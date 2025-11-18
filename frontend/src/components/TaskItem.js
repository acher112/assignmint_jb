import React, { useState } from 'react';
import './TaskItem.css';

function TaskItem({ task, onUpdateStatus, onDeleteTask }) {
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'status-completed';
      case 'in-progress':
        return 'status-in-progress';
      case 'pending':
        return 'status-pending';
      default:
        return '';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return '✅';
      case 'in-progress':
        return '⚙️';
      case 'pending':
        return '⏳';
      default:
        return '📝';
    }
  };

  const getNextStatus = (currentStatus) => {
    const statuses = ['pending', 'in-progress', 'completed'];
    const currentIndex = statuses.indexOf(currentStatus);
    return statuses[(currentIndex + 1) % statuses.length];
  };

  const getNextStatusLabel = (status) => {
    switch (status) {
      case 'pending':
        return 'Start';
      case 'in-progress':
        return 'Complete';
      case 'completed':
        return 'Reopen';
      default:
        return 'Update';
    }
  };

  const handleUpdateStatus = async () => {
    setUpdating(true);
    try {
      await onUpdateStatus(task.id, getNextStatus(task.status));
    } catch (err) {
      console.error('Error updating status:', err);
    } finally {
      setUpdating(false);
    }
  };

  const handleDeleteTask = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setDeleting(true);
      try {
        await onDeleteTask(task.id);
      } catch (err) {
        console.error('Error deleting task:', err);
        setDeleting(false);
      }
    }
  };

  return (
    <div 
      className={`task-item ${getStatusColor(task.status)}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="task-indicator"></div>
      
      <div className="task-content">
        <div className="task-header">
          <h3 className="task-title">{task.title}</h3>
          <span className={`task-status ${task.status}`}>
            {getStatusIcon(task.status)} {task.status.replace('-', ' ')}
          </span>
        </div>
        
        {task.description && (
          <p className="task-description">{task.description}</p>
        )}
      </div>
      
      <div className={`task-actions ${isHovered ? 'show' : ''}`}>
        <button
          className="btn-status"
          onClick={handleUpdateStatus}
          disabled={updating}
          title={`Mark as ${getNextStatus(task.status)}`}
        >
          {updating ? (
            <span className="btn-spinner-small"></span>
          ) : (
            <>
              <span className="btn-icon">→</span>
              <span className="btn-label">{getNextStatusLabel(task.status)}</span>
            </>
          )}
        </button>
        <button
          className="btn-delete"
          onClick={handleDeleteTask}
          disabled={deleting}
          title="Delete task"
        >
          {deleting ? (
            <span className="btn-spinner-small"></span>
          ) : (
            <>
              <span className="btn-icon">✕</span>
              <span className="btn-label">Delete</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default TaskItem;