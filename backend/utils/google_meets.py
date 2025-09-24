from typing import Optional
import json
from datetime import datetime
from google.auth.transport.requests import Request
from google.oauth2.credentials import Credentials
from googleapiclient.discovery import build

# NOTE: these will be provided by the main app module via dependency injection/import
SCOPES = ['https://www.googleapis.com/auth/calendar.readonly']
user_credentials = {}


def get_google_calendar_service(user_id: str = "default"):
    """Get Google Calendar service for a user"""
    if user_id not in user_credentials:
        return None
    
    creds = Credentials.from_authorized_user_info(user_credentials[user_id], SCOPES)
    
    if not creds or not creds.valid:
        if creds and creds.expired and creds.refresh_token:
            creds.refresh(Request())
            user_credentials[user_id] = json.loads(creds.to_json())
        else:
            return None
    
    return build('calendar', 'v3', credentials=creds)

def extract_meet_link(event):
    """Extract Google Meet link from calendar event"""
    meet_link = None
    
    # Check in conferenceData
    if 'conferenceData' in event and 'entryPoints' in event['conferenceData']:
        for entry_point in event['conferenceData']['entryPoints']:
            if entry_point.get('entryPointType') == 'video':
                meet_link = entry_point.get('uri')
                break
    
    # Check in description
    if not meet_link and 'description' in event:
        description = event['description']
        if 'meet.google.com' in description:
            import re
            meet_match = re.search(r'https://meet\.google\.com/[a-z-]+', description)
            if meet_match:
                meet_link = meet_match.group()
    
    # Check in location
    if not meet_link and 'location' in event:
        location = event['location']
        if 'meet.google.com' in location:
            meet_link = location
    
    return meet_link