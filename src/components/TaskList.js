import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';

const TaskList = ({ tasks, onToggleTask, onDeleteTask }) => {
  const [filter, setFilter] = useState('all');
  const [filteredTasks, setFilteredTasks] = useState(tasks);
  const { isDarkMode } = useTheme();

  // useEffect to filter tasks when tasks or filter changes
  useEffect(() => {
    let filtered = tasks;
    switch (filter) {
      case 'completed':
        filtered = tasks.filter(task => task.completed);
        break;
      case 'active':
        filtered = tasks.filter(task => !task.completed);
        break;
      default:
        filtered = tasks;
    }
    setFilteredTasks(filtered);
  }, [tasks, filter]);

  const handleTaskToggle = (taskId) => {
    onToggleTask(taskId);
  };

  const handleDeleteTask = (taskId) => {
    onDeleteTask(taskId);
  };

  return (
    <div className="task-list-container">
      <div className="filter-buttons">
        <button 
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All ({tasks.length})
        </button>
        <button 
          className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
          onClick={() => setFilter('active')}
        >
          Active ({tasks.filter(t => !t.completed).length})
        </button>
        <button 
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          Completed ({tasks.filter(t => t.completed).length})
        </button>
      </div>

      <div className="task-list">
        {filteredTasks.length === 0 ? (
          <p className="no-tasks">No tasks found</p>
        ) : (
          filteredTasks.map(task => (
            <div 
              key={task.id} 
              className={`task-item ${task.completed ? 'completed' : ''} ${isDarkMode ? 'dark' : 'light'}`}
            >
              <div className="task-content">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleTaskToggle(task.id)}
                  className="task-checkbox"
                />
                <div className="task-details">
                  <span className="task-text">{task.text}</span>
                  <small className="task-date">{task.createdAt}</small>
                </div>
              </div>
              <button
                onClick={() => handleDeleteTask(task.id)}
                className="delete-btn"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TaskList;