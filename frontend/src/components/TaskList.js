import React from 'react';
import TaskItem from './TaskItem';
import './TaskList.css';

function TaskList({ tasks, onUpdateStatus, onDeleteTask }) {
  if (tasks.length === 0) {
    return (
      <div className="task-list-empty">
        <div className="empty-illustration">
          <div className="empty-icon">📭</div>
          <div className="empty-decoration"></div>
        </div>
        <h3>No tasks found</h3>
        <p>Create a new task to get started or adjust your filters</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task, index) => (
        <div key={task.id} style={{ animationDelay: `${index * 0.05}s` }}>
          <TaskItem
            task={task}
            onUpdateStatus={onUpdateStatus}
            onDeleteTask={onDeleteTask}
          />
        </div>
      ))}
    </div>
  );
}

export default TaskList;