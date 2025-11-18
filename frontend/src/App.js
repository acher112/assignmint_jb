import React, { useState, useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import StatsCard from './components/StatsCard';
import { getTasks, createTask, updateTaskStatus, deleteTask } from './api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await getTasks();
      setTasks(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch tasks');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (taskData) => {
    try {
      const newTask = await createTask(taskData);
      setTasks([...tasks, newTask]);
      setError(null);
    } catch (err) {
      setError('Failed to create task');
      console.error(err);
    }
  };

  const handleUpdateStatus = async (taskId, newStatus) => {
    try {
      const updatedTask = await updateTaskStatus(taskId, newStatus);
      setTasks(tasks.map(task => task.id === taskId ? updatedTask : task));
      setError(null);
    } catch (err) {
      setError('Failed to update task');
      console.error(err);
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await deleteTask(taskId);
      setTasks(tasks.filter(task => task.id !== taskId));
      setError(null);
    } catch (err) {
      setError('Failed to delete task');
      console.error(err);
    }
  };

  // Filter and search logic
  let filteredTasks = tasks;
  
  if (filter) {
    filteredTasks = filteredTasks.filter(task => task.status === filter);
  }
  
  if (searchQuery.trim()) {
    filteredTasks = filteredTasks.filter(task =>
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  // Calculate statistics
  const stats = {
    total: tasks.length,
    pending: tasks.filter(t => t.status === 'pending').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    completed: tasks.filter(t => t.status === 'completed').length,
  };

  const completionPercentage = tasks.length > 0 
    ? Math.round((stats.completed / tasks.length) * 100)
    : 0;

  return (
    <div className="App">
      <Navbar />
      
      <div className="app-container">
        <main className="app-main">
          {/* Statistics Section */}
          <section className="stats-section">
            <h2 className="section-title">📊 Dashboard</h2>
            <div className="stats-grid">
              <StatsCard
                icon="📋"
                label="Total Tasks"
                value={stats.total}
                color="blue"
              />
              <StatsCard
                icon="⏳"
                label="Pending"
                value={stats.pending}
                color="orange"
              />
              <StatsCard
                icon="⚙️"
                label="In Progress"
                value={stats.inProgress}
                color="purple"
              />
              <StatsCard
                icon="✅"
                label="Completed"
                value={stats.completed}
                color="green"
              />
            </div>
            
            {/* Progress Bar */}
            <div className="progress-section">
              <div className="progress-header">
                <span>Overall Progress</span>
                <span className="progress-percentage">{completionPercentage}%</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${completionPercentage}%` }}
                ></div>
              </div>
            </div>
          </section>

          {/* Create Task Section */}
          <section className="create-section">
            <TaskForm onAddTask={handleAddTask} />
          </section>

          {/* Error Message */}
          {error && (
            <div className="error-banner">
              <span>⚠️ {error}</span>
              <button onClick={() => setError(null)}>✕</button>
            </div>
          )}

          {/* Filter and Search Section */}
          <section className="control-section">
            <div className="search-box">
              <input
                type="text"
                placeholder="🔍 Search tasks by title or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="filter-section">
              <button 
                className={filter === null ? 'filter-btn active' : 'filter-btn'}
                onClick={() => setFilter(null)}
              >
                📊 All ({stats.total})
              </button>
              <button 
                className={filter === 'pending' ? 'filter-btn active' : 'filter-btn'}
                onClick={() => setFilter('pending')}
              >
                ⏳ Pending ({stats.pending})
              </button>
              <button 
                className={filter === 'in-progress' ? 'filter-btn active' : 'filter-btn'}
                onClick={() => setFilter('in-progress')}
              >
                ⚙️ In Progress ({stats.inProgress})
              </button>
              <button 
                className={filter === 'completed' ? 'filter-btn active' : 'filter-btn'}
                onClick={() => setFilter('completed')}
              >
                ✅ Completed ({stats.completed})
              </button>
            </div>
          </section>

          {/* Tasks List Section */}
          <section className="tasks-section">
            <h2 className="section-title">
              📝 Tasks {filter && `(${filter.replace('-', ' ').toUpperCase()})`}
            </h2>
            {loading ? (
              <div className="loading-container">
                <div className="spinner-large"></div>
                <p>Loading your tasks...</p>
              </div>
            ) : (
              <TaskList 
                tasks={filteredTasks}
                onUpdateStatus={handleUpdateStatus}
                onDeleteTask={handleDeleteTask}
              />
            )}
          </section>
        </main>
      </div>
    </div>
  );
}

export default App;