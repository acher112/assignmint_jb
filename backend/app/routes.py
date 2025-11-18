from fastapi import APIRouter, HTTPException, Query, status
from models.task import Task, TaskCreate, TaskUpdateStatus, ALLOWED_STATUSES
from core.database import get_tasks_from_db, get_task_by_id_from_db, add_task_to_db, delete_task_from_db, update_task_in_db
from typing import List, Optional

router = APIRouter()

@router.post("/tasks", response_model=Task, status_code=status.HTTP_201_CREATED)
def create_task(task_data: TaskCreate):
    """Create a new task (POST /api/tasks) """
    new_task = Task(**task_data.dict())
    return add_task_to_db(new_task)

@router.get("/tasks", response_model=List[Task])
def list_tasks(status_filter: Optional[str] = Query(None, description="Filter by status")):
    """List all tasks with optional status filter (GET /api/tasks) """
    all_tasks = get_tasks_from_db()

    # Apply optional status filter
    if status_filter is not None:
        if status_filter not in ALLOWED_STATUSES:
            # Handle invalid status query
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Invalid status filter. Must be one of: {', '.join(ALLOWED_STATUSES)}"
            )
        filtered_tasks = [task for task in all_tasks if task.status == status_filter]
        return filtered_tasks

    return all_tasks

@router.patch("/tasks/{task_id}", response_model=Task)
def update_task_status(task_id: str, status_update: TaskUpdateStatus):
    """Update task status (PATCH /api/tasks/:id) """
    task = get_task_by_id_from_db(task_id)
    if not task:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Task not found") # Handle 404 for non-existent tasks 

    # Apply the status update
    task.status = status_update.status
    return update_task_in_db(task)

@router.delete("/tasks/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_task(task_id: str):
    """Delete a task (DELETE /api/tasks/:id) """
    task = get_task_by_id_from_db(task_id)
    if not task:
        # A successful delete of a non-existent resource often returns 204 or 404.
        # We'll return 404 for explicit error handling.
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Task not found")

    delete_task_from_db(task_id)
    return