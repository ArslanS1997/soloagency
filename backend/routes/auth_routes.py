from fastapi import APIRouter, HTTPException
from google_auth_oauthlib.flow import Flow
from utils.google_meets import get_google_calendar_service
import json
import os
 

router = APIRouter(prefix="/auth", tags=["auth"])

GOOGLE_CLIENT_ID = os.getenv("GOOGLE_CLIENT_ID")
GOOGLE_CLIENT_SECRET = os.getenv("GOOGLE_CLIENT_SECRET")
# Infer backend origin from env:
# Priority: API_ORIGIN -> derive from FRONTEND_URL (swap port to 8000) -> fallback localhost
FRONTEND_URL = os.getenv("FRONTEND_URL")

# Backend base URL (origin) from env; defaults to local dev
BACKEND_URL = os.getenv("BACKEND_URL", "http://localhost:8000")

GOOGLE_CAL_REDIRECT_URI = os.getenv("GOOGLE_CAL_REDIRECT_URI", f"{BACKEND_URL}/auth/google/callback")
GOOGLE_LOGIN_REDIRECT_URI = os.getenv("GOOGLE_LOGIN_REDIRECT_URI", f"{BACKEND_URL}/auth/login/callback")


@router.get("/google")
async def google_auth():
    """Initiate Google OAuth2 flow"""
    if not GOOGLE_CLIENT_ID or not GOOGLE_CLIENT_SECRET:
        raise HTTPException(status_code=500, detail="Google OAuth2 not configured. Please set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET environment variables.")
    
    flow = Flow.from_client_config(
        {
            "web": {
                "client_id": GOOGLE_CLIENT_ID,
                "client_secret": GOOGLE_CLIENT_SECRET,
                "auth_uri": "https://accounts.google.com/o/oauth2/auth",
                "token_uri": "https://oauth2.googleapis.com/token",
                "redirect_uris": [GOOGLE_CAL_REDIRECT_URI]
            }
        },
        scopes=SCOPES
    )
    flow.redirect_uri = GOOGLE_CAL_REDIRECT_URI
    
    authorization_url, state = flow.authorization_url(
        access_type='offline',
        include_granted_scopes='true'
    )
    
    return {"authorization_url": authorization_url, "state": state}

@router.get("/google/callback")
async def google_callback(code: str, state: str | None = None):
    """Handle Google OAuth2 callback"""
    if not GOOGLE_CLIENT_ID or not GOOGLE_CLIENT_SECRET:
        raise HTTPException(status_code=500, detail="Google OAuth2 not configured")
    
    flow = Flow.from_client_config(
        {
            "web": {
                "client_id": GOOGLE_CLIENT_ID,
                "client_secret": GOOGLE_CLIENT_SECRET,
                "auth_uri": "https://accounts.google.com/o/oauth2/auth",
                "token_uri": "https://oauth2.googleapis.com/token",
                "redirect_uris": [GOOGLE_CAL_REDIRECT_URI]
            }
        },
        scopes=SCOPES
    )
    flow.redirect_uri = GOOGLE_CAL_REDIRECT_URI
    
    try:
        flow.fetch_token(code=code)
        credentials = flow.credentials
        
        # Store credentials (use proper user ID in production)
        user_id = "default"
        user_credentials[user_id] = json.loads(credentials.to_json())
        # Mark session as logged in as well (identity)
        user_sessions.add(user_id)
        return {"message": "Successfully connected to Google Calendar", "user_id": user_id, "logged_in": True}
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to authenticate: {str(e)}")

@router.get("/google/status")
async def google_auth_status(user_id: str = "default"):
    """Check if user is authenticated with Google"""
    service = get_google_calendar_service(user_id)
    return {"authenticated": service is not None}


# Identity login (Sign in with Google)
@router.get("/login")
async def login_start():
    flow = Flow.from_client_config(
        {
            "web": {
                "client_id": GOOGLE_CLIENT_ID,
                "client_secret": GOOGLE_CLIENT_SECRET,
                "auth_uri": "https://accounts.google.com/o/oauth2/auth",
                "token_uri": "https://oauth2.googleapis.com/token",
                "redirect_uris": [GOOGLE_LOGIN_REDIRECT_URI],
            }
        },
        scopes=ID_SCOPES,
    )
    flow.redirect_uri = GOOGLE_LOGIN_REDIRECT_URI
    authorization_url, state = flow.authorization_url(
        access_type='online',
        include_granted_scopes='true',
        prompt='select_account',
    )
    return {"authorization_url": authorization_url, "state": state}


@router.get("/login/callback")
async def login_callback(code: str, state: str | None = None):
    if not GOOGLE_CLIENT_ID or not GOOGLE_CLIENT_SECRET:
        raise HTTPException(status_code=500, detail="Google OAuth2 not configured")

    flow = Flow.from_client_config(
        {
            "web": {
                "client_id": GOOGLE_CLIENT_ID,
                "client_secret": GOOGLE_CLIENT_SECRET,
                "auth_uri": "https://accounts.google.com/o/oauth2/auth",
                "token_uri": "https://oauth2.googleapis.com/token",
                "redirect_uris": [GOOGLE_LOGIN_REDIRECT_URI],
            }
        },
        scopes=ID_SCOPES,
    )
    flow.redirect_uri = GOOGLE_LOGIN_REDIRECT_URI

    try:
        flow.fetch_token(code=code)
        # tokens unused beyond identity demo; mark session
        user_id = "default"
        user_sessions.add(user_id)
        return {"message": "Login successful", "logged_in": True, "user_id": user_id}
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to authenticate: {str(e)}")

@router.get("/login/status")
async def login_status(user_id: str = "default"):
    return {"logged_in": user_id in user_sessions}