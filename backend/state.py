from typing import Dict, Any, Set

# Shared state for Google auth across modules
SCOPES = ['https://www.googleapis.com/auth/calendar.readonly']
user_credentials: Dict[str, Any] = {}

# Identity scopes and simple in-memory session tracking
ID_SCOPES = ['openid', 'email', 'profile']
user_sessions: Set[str] = set()


