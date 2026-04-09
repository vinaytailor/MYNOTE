import api from './api';

// Note API endpoints
export const noteAPI = {
  createNote: (noteData) => api.post('/notes', noteData),
  getNotes: () => api.get('/notes'),
  getNoteById: (id) => api.get(`/notes/${id}`),
  updateNote: (id, noteData) => api.put(`/notes/${id}`, noteData),
  deleteNote: (id) => api.delete(`/notes/${id}`),
};

// Task API endpoints
export const taskAPI = {
  createTask: (taskData) => api.post('/tasks', taskData),
  getTasks: () => api.get('/tasks'),
  getTaskById: (id) => api.get(`/tasks/${id}`),
  updateTask: (id, taskData) => api.put(`/tasks/${id}`, taskData),
  deleteTask: (id) => api.delete(`/tasks/${id}`),
  toggleTaskCompletion: (id) => api.patch(`/tasks/${id}/toggle`),
};

// Reminder API endpoints
export const reminderAPI = {
  createReminder: (reminderData) => api.post('/reminders', reminderData),
  getReminders: () => api.get('/reminders'),
  getReminderById: (id) => api.get(`/reminders/${id}`),
  updateReminder: (id, reminderData) => api.put(`/reminders/${id}`, reminderData),
  deleteReminder: (id) => api.delete(`/reminders/${id}`),
};

// Backup API endpoints
export const backupAPI = {
  createBackup: () => api.post('/backup'),
  getBackups: () => api.get('/backups'),
  restoreBackup: (backupIndex) => api.post('/restore', { backupIndex }),
  exportData: () => api.get('/export'),
  deleteBackup: (backupIndex) => api.delete(`/backups/${backupIndex}`),
};

// User API endpoints
export const userAPI = {
  register: (userData) => api.post('/register', userData),
  login: (credentials) => api.post('/login', credentials),
  getProfile: (id) => api.get(`/profile/${id}`),
  updateProfile: (userData) => api.put('/update', userData),
};
