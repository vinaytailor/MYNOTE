import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { taskAPI } from '../services/apiService';
import styles from './TaskManager.module.css';

export default function TaskManager() {
  const { preferences } = useAppContext();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dueDate: '',
    priority: 'medium',
    category: 'Personal',
    completed: false,
  });

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    setLoading(true);
    try {
      const response = await taskAPI.getTasks();
      if (response.data.tasks) {
        setTasks(response.data.tasks);
      }
    } catch (err) {
      setError('Failed to load tasks');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      setError('Task title is required');
      return;
    }

    try {
      if (editingId) {
        await taskAPI.updateTask(editingId, formData);
      } else {
        await taskAPI.createTask(formData);
      }

      loadTasks();
      resetForm();
      setError('');
    } catch (err) {
      setError('Failed to save task');
      console.error(err);
    }
  };

  const handleToggleTask = async (id) => {
    try {
      await taskAPI.toggleTaskCompletion(id);
      loadTasks();
    } catch (err) {
      setError('Failed to update task');
      console.error(err);
    }
  };

  const handleDeleteTask = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await taskAPI.deleteTask(id);
        loadTasks();
      } catch (err) {
        setError('Failed to delete task');
        console.error(err);
      }
    }
  };

  const handleEdit = (task) => {
    setFormData({
      title: task.title,
      description: task.description,
      dueDate: task.dueDate?.split('T')[0] || '',
      priority: task.priority,
      category: task.category,
      completed: task.completed,
    });
    setEditingId(task._id);
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      dueDate: '',
      priority: 'medium',
      category: 'Personal',
      completed: false,
    });
    setEditingId(null);
    setShowForm(false);
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return true;
  });

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return '#ff6b6b';
      case 'medium':
        return '#ffd93d';
      case 'low':
        return '#6bcf7f';
      default:
        return '#666';
    }
  };

  if (loading && tasks.length === 0) {
    return <div className={styles.loading}>Loading tasks...</div>;
  }

  return (
    <div className={styles.taskManager} style={{
      '--primary-color': preferences.primaryColor,
      '--accent-color': preferences.accentColor,
    }}>
      <div className={styles.header}>
        <h2>📋 Task Manager</h2>
        <button
          className={styles.addBtn}
          onClick={() => {
            resetForm();
            setShowForm(!showForm);
          }}
        >
          {showForm ? '✕ Close' : '+ New Task'}
        </button>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      {showForm && (
        <form className={styles.form} onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Task title..."
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
          />

          <textarea
            placeholder="Description (optional)..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />

          <div className={styles.formRow}>
            <input
              type="date"
              value={formData.dueDate}
              onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
            />

            <select
              value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
            >
              <option value="low">Low Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="high">High Priority</option>
            </select>

            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            >
              <option value="Personal">Personal</option>
              <option value="Work">Work</option>
              <option value="Shopping">Shopping</option>
              <option value="Health">Health</option>
              <option value="Finance">Finance</option>
            </select>
          </div>

          <div className={styles.formButtons}>
            <button type="submit" className={styles.submitBtn}>
              {editingId ? 'Update Task' : 'Add Task'}
            </button>
            <button type="button" className={styles.cancelBtn} onClick={resetForm}>
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className={styles.filterButtons}>
        <button
          className={`${styles.filterBtn} ${filter === 'all' ? styles.active : ''}`}
          onClick={() => setFilter('all')}
        >
          All ({tasks.length})
        </button>
        <button
          className={`${styles.filterBtn} ${filter === 'pending' ? styles.active : ''}`}
          onClick={() => setFilter('pending')}
        >
          Pending ({tasks.filter((t) => !t.completed).length})
        </button>
        <button
          className={`${styles.filterBtn} ${filter === 'completed' ? styles.active : ''}`}
          onClick={() => setFilter('completed')}
        >
          Completed ({tasks.filter((t) => t.completed).length})
        </button>
      </div>

      <div className={styles.tasksList}>
        {filteredTasks.length === 0 ? (
          <div className={styles.emptyState}>
            <p>✨ No tasks yet. Create one to get started!</p>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <div
              key={task._id}
              className={`${styles.taskCard} ${task.completed ? styles.completed : ''}`}
              style={{ borderLeftColor: getPriorityColor(task.priority) }}
            >
              <div className={styles.taskHeader}>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggleTask(task._id)}
                  className={styles.checkbox}
                />
                <h3 className={styles.title}>{task.title}</h3>
                <span className={styles.priority} style={{ color: getPriorityColor(task.priority) }}>
                  {task.priority.toUpperCase()}
                </span>
              </div>

              {task.description && <p className={styles.description}>{task.description}</p>}

              <div className={styles.taskFooter}>
                {task.dueDate && (
                  <span className={styles.dueDate}>
                    📅 {new Date(task.dueDate).toLocaleDateString()}
                  </span>
                )}
                <span className={styles.category}>{task.category}</span>
                <div className={styles.actions}>
                  <button className={styles.editBtn} onClick={() => handleEdit(task)}>
                    ✏️  Edit
                  </button>
                  <button
                    className={styles.deleteBtn}
                    onClick={() => handleDeleteTask(task._id)}
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
