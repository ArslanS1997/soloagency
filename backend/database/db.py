import os
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./backend.sqlite3")

# SQLite needs check_same_thread=False in single-threaded dev servers
engine = create_engine(
    DATABASE_URL,
    pool_pre_ping=True,
    connect_args={"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {}
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# FastAPI dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def is_sqlite_database() -> bool:
    return DATABASE_URL.startswith("sqlite")


def should_auto_create_tables() -> bool:
    """
    For dev (SQLite), default to auto-creating tables on startup.
    For non-SQLite (production), default to NOT auto-creating unless explicitly enabled.
    Override with DB_AUTO_CREATE=true/false.
    """
    val = os.getenv("DB_AUTO_CREATE")
    if val is not None:
        return val.lower() in {"1", "true", "yes", "on"}
    return is_sqlite_database()