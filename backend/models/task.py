from sqlalchemy import Column, String, DateTime
from sqlalchemy.sql import func
from pydantic import BaseModel, Field, validator
from typing import Optional
from datetime import datetime
import uuid
from core.database import Base

# SQLAlchemy Model (Database Table)
class TaskDB(Base):
    __tablename__ = "tasks"

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    title = Column(String(100), nullable=False)
    description = Column(String, nullable=True)
    status = Column(String(20), default="pending", nullable=False)
    createdAt = Column(DateTime, default=func.now(), nullable=False)

# Pydantic Models (API Schemas)
ALLOWED_STATUSES = ["pending", "in-progress", "completed"]

class TaskBase(BaseModel):
    title: str = Field(..., max_length=100)
    description: Optional[str] = None

class TaskCreate(TaskBase):
    pass

class TaskUpdateStatus(BaseModel):
    status: str

    @validator('status')
    def validate_status(cls, value):
        if value not in ALLOWED_STATUSES:
            raise ValueError(f"Status must be one of: {', '.join(ALLOWED_STATUSES)}")
        return value

class Task(TaskBase):
    id: str
    status: str = "pending"
    createdAt: datetime

    class Config:
        orm_mode = True
        from_attributes = True  # For Pydantic v2