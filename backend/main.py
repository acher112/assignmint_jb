from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List

from core.database import engine, get_db, Base
from models.task import Task, TaskCreate, TaskUpdateStatus, TaskDB
from crud import (
    get_tasks_from_db,
    get_task_by_id_from_db,
    add_task_to_db,
    update_task_status_in_db,
    delete_task_from_db
)

# Create all database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Task Management API", version="1.0.0")

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "Task Management API is running", "database": "SQLite"}

@app.get("/health")
def health_check(db: Session = Depends(get_db)):
    """Check database connection"""
    try:
        db.execute("SELECT 1")
        task_count = db.query(TaskDB).count()
        return {
            "status": "healthy",
            "database": "connected",
            "total_tasks": task_count
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Database error: {str(e)}")

# ✅ CHANGED: Added /api prefix to all routes below
@app.get("/api/tasks", response_model=List[Task])
def get_tasks(db: Session = Depends(get_db)):
    """Get all tasks"""
    tasks = get_tasks_from_db(db)
    return tasks

@app.get("/api/tasks/{task_id}", response_model=Task)
def get_task(task_id: str, db: Session = Depends(get_db)):
    """Get a specific task by ID"""
    task = get_task_by_id_from_db(db, task_id)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    return task

@app.post("/api/tasks", response_model=Task, status_code=201)
def create_task(task: TaskCreate, db: Session = Depends(get_db)):
    """Create a new task"""
    new_task = add_task_to_db(db, task)
    return new_task

@app.patch("/api/tasks/{task_id}/status", response_model=Task)
def update_task_status(task_id: str, status_update: TaskUpdateStatus, db: Session = Depends(get_db)):
    """Update task status"""
    updated_task = update_task_status_in_db(db, task_id, status_update)
    if not updated_task:
        raise HTTPException(status_code=404, detail="Task not found")
    return updated_task

@app.delete("/api/tasks/{task_id}", status_code=204)
def delete_task(task_id: str, db: Session = Depends(get_db)):
    """Delete a task"""
    deleted = delete_task_from_db(db, task_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Task not found")
    return None

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=5000)
