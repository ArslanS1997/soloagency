from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from pathlib import Path

from routes.chat_routes import router as chat_router
from routes.auth_routes import router as auth_router
from routes.meeting_routes import router as meetings_router
from routes.notes_routes import router as notes_router
from routes.leads_routes import router as leads_router

from database.db import engine, should_auto_create_tables
from database.models import Base

# Load env from backend/.env regardless of working directory
load_dotenv(dotenv_path=Path(__file__).with_name('.env'))

app = FastAPI(title="Agency Tools API", version="1.0.0")

# CORS middleware for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Root endpoint
@app.get("/")
async def root():
    return {"message": "Agency Tools API is running"}
    
app.include_router(auth_router)
app.include_router(chat_router)
app.include_router(meetings_router)
app.include_router(notes_router)
app.include_router(leads_router)

@app.on_event("startup")
def on_startup():
    # Dev: auto-create for SQLite. Prod: require DB_AUTO_CREATE=true to run.
    if should_auto_create_tables():
        Base.metadata.create_all(bind=engine)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)
