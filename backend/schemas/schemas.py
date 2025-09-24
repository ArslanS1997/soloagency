from pydantic import BaseModel
from typing import List, Optional



from typing import List, Optional
from pydantic import BaseModel


class ChatMessage(BaseModel):
    message: str
    user_id: Optional[str] = None


class ChatResponse(BaseModel):
    response: str
    timestamp: str


class Meeting(BaseModel):
    id: Optional[str] = None
    title: str
    date: str
    time: str
    attendees: List[str]
    description: Optional[str] = None
    location: Optional[str] = None
    end_time: Optional[str] = None
    meet_link: Optional[str] = None
    google_event_id: Optional[str] = None
    html_link: Optional[str] = None
    source: Optional[str] = None


class Note(BaseModel):
    id: Optional[str] = None
    title: str
    content: str
    tags: List[str] = []
    created_at: Optional[str] = None


class Lead(BaseModel):
    id: Optional[str] = None
    name: str
    email: str
    phone: Optional[str] = None
    company: Optional[str] = None
    status: str = "new"  # new, contacted, qualified, converted
    source: Optional[str] = None
    notes: Optional[str] = None