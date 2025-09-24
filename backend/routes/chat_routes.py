from fastapi import APIRouter
from schemas.schemas import ChatMessage, ChatResponse

router = APIRouter(prefix="/api/chat", tags=["chat"])


@router.post("", response_model=ChatResponse)
async def chat_message(message: ChatMessage):
    return ChatResponse(
        response="This is a placeholder response. AI chat functionality will be implemented here.",
        timestamp=datetime.utcnow().isoformat(),
    )


@router.get("/history")
async def get_chat_history(user_id: str | None = None):
    return {"messages": [], "message": "Chat history endpoint - to be implemented"}
