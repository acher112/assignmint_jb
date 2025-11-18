import React, { useState } from 'react';
import './TaskForm.css';

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert('Please enter a task title');
      return;
    }

    setLoading(true);
    try {
      await onAddTask({
        title: title.trim(),
        description: description.trim(),
      });
      setTitle('');
      setDescription('');
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error('Error adding task:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-header">
        <div>
          <h2>✨ Create New Task</h2>
          <p className="form-subtitle">Add a new task to your list</p>
        </div>
        {success && <div className="success-badge">✓ Task added successfully!</div>}
      </div>
      
      <div className="form-group">
        <label htmlFor="title">Task Title *</label>
        <input
          id="title"
          type="text"
          placeholder="Enter task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={loading}
          required
          maxLength="100"
        />
        <span className="char-count">{title.length}/100</span>
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          placeholder="Enter task description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          disabled={loading}
          rows="3"
          maxLength="500"
        />
        <span className="char-count">{description.length}/500</span>
      </div>

      <button type="submit" disabled={loading} className="submit-btn">
        {loading ? (
          <>
            <span className="btn-spinner"></span>
            Adding...
          </>
        ) : (
          <>
            ➕ Add Task
          </>
        )}
      </button>
    </form>
  );
}

export default TaskForm;