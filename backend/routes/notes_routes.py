from fastapi import APIRouter
from schemas.schemas import Note

router = APIRouter(prefix="/api/notes", tags=["notes"])


@router.get("")
async def get_notes():
    return {"notes": [], "message": "Notes endpoint - to be implemented"}


@router.post("")
async def create_note(note: Note):
    return {"message": "Note created successfully", "note_id": "placeholder_id"}


@router.get("/{note_id}")
async def get_note(note_id: str):
    return {"note": None, "message": f"Note {note_id} endpoint - to be implemented"}


@router.put("/{note_id}")
async def update_note(note_id: str, note: Note):
    return {"message": f"Note {note_id} updated successfully"}


@router.delete("/{note_id}")
async def delete_note(note_id: str):
    return {"message": f"Note {note_id} deleted successfully"}


@router.get("/search")
async def search_notes(query: str):
    return {"notes": [], "message": f"Search for '{query}' - to be implemented"}


