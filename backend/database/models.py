from datetime import datetime
from enum import Enum as PyEnum
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from backend.database.db import Base

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)

    # Basic identity fields — expand as needed
    email = Column(String, unique=True, index=True, nullable=False)
    name = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    subscriptions = relationship("Subscription", back_populates="user", cascade="all, delete-orphan")
    meetings = relationship("Meeting", back_populates="user", cascade="all, delete-orphan")
    notes = relationship("Note", back_populates="user", cascade="all, delete-orphan")

class SubscriptionStatus(str, PyEnum):
    active = "active"
    canceled = "canceled"
    past_due = "past_due"
    trialing = "trialing"

class Subscription(Base):
    __tablename__ = "subscriptions"
    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    plan = Column(String, nullable=False)              # e.g. 'basic', 'pro'
    provider = Column(String, default="stripe")        # e.g. 'stripe', 'paddle'
    external_id = Column(String, nullable=True)        # provider subscription id
    status = Column(String, default="active")          # or use Enum if preferred
    is_recurring = Column(Boolean, default=True)
    current_period_end = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    user = relationship("User", back_populates="subscriptions")


class Meeting(Base):
    __tablename__ = "meetings"
    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    title = Column(String, nullable=False)
    description = Column(String, nullable=True)
    date = Column(String, nullable=False)       # ISO date string or switch to DateTime
    time = Column(String, nullable=False)
    end_time = Column(String, nullable=True)
    location = Column(String, nullable=True)
    meet_link = Column(String, nullable=True)
    google_event_id = Column(String, nullable=True)
    html_link = Column(String, nullable=True)
    source = Column(String, nullable=True, default="google_calendar")
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    user = relationship("User", back_populates="meetings")


class Note(Base):
    __tablename__ = "notes"
    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    title = Column(String, nullable=False)
    content = Column(String, nullable=False)
    tags = Column(String, nullable=True)  # comma-separated, or normalize later
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    user = relationship("User", back_populates="notes")
