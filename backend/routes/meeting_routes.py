from fastapi import APIRouter, HTTPException
from datetime import datetime, timedelta
from typing import List

from schemas.schemas import Meeting
from utils.google_meets import get_google_calendar_service, extract_meet_link

router = APIRouter(prefix="/api/meetings", tags=["meetings"])


@router.get("")
async def get_meetings(user_id: str = "default", days_ahead: int = 30):
    service = get_google_calendar_service(user_id)
    if not service:
        return {"meetings": [], "message": "Not authenticated with Google Calendar. Please connect your Google account first."}

    try:
        now = datetime.utcnow()
        time_max = now + timedelta(days=days_ahead)

        events_result = service.events().list(
            calendarId='primary',
            timeMin=now.isoformat() + 'Z',
            timeMax=time_max.isoformat() + 'Z',
            maxResults=50,
            singleEvents=True,
            orderBy='startTime'
        ).execute()

        events = events_result.get('items', [])
        meetings: List[dict] = []

        for event in events:
            start = event['start'].get('dateTime', event['start'].get('date'))
            end = event['end'].get('dateTime', event['end'].get('date'))

            if 'T' in start:
                start_dt = datetime.fromisoformat(start.replace('Z', '+00:00'))
                end_dt = datetime.fromisoformat(end.replace('Z', '+00:00'))
                date_str = start_dt.strftime('%Y-%m-%d')
                time_str = start_dt.strftime('%I:%M %p')
                end_time_str = end_dt.strftime('%I:%M %p')
            else:
                date_str = start
                time_str = "All day"
                end_time_str = "All day"

            attendees: List[str] = []
            if 'attendees' in event:
                for attendee in event['attendees']:
                    if 'email' in attendee:
                        attendees.append(attendee['email'])

            meet_link = extract_meet_link(event)

            meeting = {
                "id": event['id'],
                "title": event.get('summary', 'No Title'),
                "description": event.get('description', ''),
                "date": date_str,
                "time": time_str,
                "end_time": end_time_str,
                "attendees": attendees,
                "location": event.get('location', ''),
                "meet_link": meet_link,
                "google_event_id": event['id'],
                "html_link": event.get('htmlLink', ''),
                "source": "google_calendar"
            }
            meetings.append(meeting)

        return {
            "meetings": meetings,
            "total": len(meetings),
            "message": f"Successfully retrieved {len(meetings)} meetings from Google Calendar"
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to retrieve meetings: {str(e)}")


@router.post("")
async def create_meeting(meeting: Meeting):
    return {"message": "Meeting created successfully", "meeting_id": "placeholder_id"}


@router.get("/{meeting_id}")
async def get_meeting(meeting_id: str):
    return {"meeting": None, "message": f"Meeting {meeting_id} endpoint - to be implemented"}


@router.put("/{meeting_id}")
async def update_meeting(meeting_id: str, meeting: Meeting):
    return {"message": f"Meeting {meeting_id} updated successfully"}


@router.delete("/{meeting_id}")
async def delete_meeting(meeting_id: str):
    return {"message": f"Meeting {meeting_id} deleted successfully"}


@router.get("/availability/{date}")
async def check_availability(date: str):
    return {"available_slots": [], "message": f"Availability for {date} - to be implemented"}


