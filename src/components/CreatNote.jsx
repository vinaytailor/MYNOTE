import React, { useState } from 'react';
import styles from './CreatNote.module.css';

const API_BASE_URL = import.meta.env.REACT_APP_API_URL || 'http://localhost:8080';

export default function CreateNote() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleCreateNote = async (e) => {
    e.preventDefault();
    
    if (!title.trim() && !content.trim()) {
      setError('Title or content is required');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/notes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, content }),
      });

      if (!response.ok) {
        throw new Error('Failed to create note');
      }

      const data = await response.json();
      console.log('Note created successfully:', data);
      
      setTitle('');
      setContent('');
      setError(null);
    } catch (err) {
      setError(err.message || 'An error occurred while creating the note');
      console.error('Error creating note:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles['create-note-container']}>
      <h2>Create a New Note</h2>
      {error && <div className={styles['error-message']}>{error}</div>}
      <form onSubmit={handleCreateNote}>
        <input
          type="text"
          placeholder="Note Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={styles['note-title-input']}
          disabled={loading}
        />
        <textarea
          placeholder="Write your note here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className={styles['note-content-textarea']}
          rows="6"
          disabled={loading}
        />
        <button 
          type="submit" 
          className={styles['create-note-btn']}
          disabled={loading}
        >
          {loading ? 'Creating...' : 'Create Note'}
        </button>
      </form>
    </div>
  );
}
