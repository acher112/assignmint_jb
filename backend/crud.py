from sqlalchemy.orm import Session
from models.task import TaskDB, TaskCreate, TaskUpdateStatus
from typing import List, Optional
import uuid

def get_tasks_from_db(db: Session) -> List[TaskDB]:
    """Retrieves all tasks from SQLite database."""
    return db.query(TaskDB).all()

def get_task_by_id_from_db(db: Session, task_id: str) -> Optional[TaskDB]:
    """Retrieves a single task by ID from SQLite database."""
    return db.query(TaskDB).filter(TaskDB.id == task_id).first()

def add_task_to_db(db: Session, task: TaskCreate) -> TaskDB:
    """Adds a new task to SQLite database."""
    db_task = TaskDB(
        id=str(uuid.uuid4()),
        title=task.title,
        description=task.description,
        status="pending"
    )
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task

def update_task_status_in_db(db: Session, task_id: str, status_update: TaskUpdateStatus) -> Optional[TaskDB]:
    """Updates task status in SQLite database."""
    db_task = db.query(TaskDB).filter(TaskDB.id == task_id).first()
    if db_task:
        db_task.status = status_update.status
        db.commit()
        db.refresh(db_task)
    return db_task

def delete_task_from_db(db: Session, task_id: str) -> bool:
    """Deletes a task from SQLite database."""
    db_task = db.query(TaskDB).filter(TaskDB.id == task_id).first()
    if db_task:
        db.delete(db_task)
        db.commit()
        return True
    return False