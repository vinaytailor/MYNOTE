import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { noteAPI } from '../services/apiService';
import styles from './NoteEditor.module.css';

export default function NoteEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { preferences, User } = useAppContext();

  const [note, setNote] = useState({
    title: '',
    content: '',
    category: 'General',
    tags: [],
    color: '#FFFFFF',
    isPinned: false,
    isArchived: false,
    fontSize: preferences.fontSize,
    fontFamily: preferences.fontFamily,
  });

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [tagInput, setTagInput] = useState('');

  // Load note if editing
  useEffect(() => {
    if (id) {
      loadNote();
    }
  });

  const loadNote = async () => {
    setLoading(true);
    try {
      const response = await noteAPI.getNoteById(id);
      if (response.data.note) {
        setNote(response.data.note);
      }
    } catch (err) {
      setError('Failed to load note');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!note.title.trim() && !note.content.trim()) {
      setError('Title or content is required');
      return;
    }

    setSaving(true);
    setError('');

    try {
      if (id) {
        await noteAPI.updateNote(id, note);
      } else {
        await noteAPI.createNote(note);
      }
      navigate('/');
    } catch (err) {
      setError('Failed to save note');
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleAddTag = () => {
    if (tagInput.trim() && note.tags.length < 10) {
      setNote({
        ...note,
        tags: [...note.tags, tagInput.trim()],
      });
      setTagInput('');
    }
  };

  const handleRemoveTag = (indexToRemove) => {
    setNote({
      ...note,
      tags: note.tags.filter((_, index) => index !== indexToRemove),
    });
  };

  if (loading) {
    return <div className={styles.loading}>Loading note...</div>;
  }

  return (
    <div className={styles.editorContainer} style={{
      '--primary-color': preferences.primaryColor,
      '--accent-color': preferences.accentColor,
      '--font-family': preferences.fontFamily,
    }}>
      <div className={styles.header}>
        <button className={styles.backBtn} onClick={() => navigate('/')}>
          ← Back
        </button>
        <div className={styles.headerActions}>
          <label className={styles.colorPicker}>
            <input
              type="color"
              value={note.color}
              onChange={(e) => setNote({ ...note, color: e.target.value })}
              title="Note color"
            />
            Color
          </label>

          <button
            className={`${styles.btn} ${note.isPinned ? styles.active : ''}`}
            onClick={() => setNote({ ...note, isPinned: !note.isPinned })}
            title={note.isPinned ? 'Unpin note' : 'Pin note'}
          >
            📌 {note.isPinned ? 'Pinned' : 'Pin'}
          </button>

          <select
            value={note.fontFamily}
            onChange={(e) => setNote({ ...note, fontFamily: e.target.value })}
            className={styles.fontSelect}
          >
            <option value="Arial">Arial</option>
            <option value="Georgia">Georgia</option>
            <option value="Times New Roman">Times New Roman</option>
            <option value="Courier New">Courier New</option>
            <option value="Verdana">Verdana</option>
          </select>

          <input
            type="number"
            min="10"
            max="24"
            value={note.fontSize}
            onChange={(e) => setNote({ ...note, fontSize: parseInt(e.target.value) })}
            className={styles.fontSizeInput}
            title="Font size"
          />

          <button className={styles.saveBtn} onClick={handleSave} disabled={saving}>
            {saving ? '💾 Saving...' : '💾 Save'}
          </button>
        </div>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      <div className={styles.editorArea} style={{ backgroundColor: note.color }}>
        <input
          type="text"
          value={note.title}
          onChange={(e) => setNote({ ...note, title: e.target.value })}
          placeholder="Note Title..."
          className={styles.titleInput}
          style={{ fontFamily: note.fontFamily, fontSize: note.fontSize + 4 }}
        />

        <select
          value={note.category}
          onChange={(e) => setNote({ ...note, category: e.target.value })}
          className={styles.categorySelect}
        >
          <option value="General">General</option>
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
          <option value="Ideas">Ideas</option>
          <option value="Todo">Todo</option>
          <option value="Travel">Travel</option>
          <option value="Health">Health</option>
          <option value="Finance">Finance</option>
        </select>

        <textarea
          value={note.content}
          onChange={(e) => setNote({ ...note, content: e.target.value })}
          placeholder="Start typing your note..."
          className={styles.contentTextarea}
          style={{ fontFamily: note.fontFamily, fontSize: note.fontSize }}
        />
      </div>

      <div className={styles.tagsSection}>
        <h3>Tags</h3>
        <div className={styles.tagsContainer}>
          {note.tags.map((tag, index) => (
            <span key={index} className={styles.tag}>
              {tag}
              <button
                type="button"
                onClick={() => handleRemoveTag(index)}
                className={styles.removeTag}
              >
                ✕
              </button>
            </span>
          ))}
        </div>

        <div className={styles.tagInput}>
          <input
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
            placeholder="Add a tag and press Enter"
          />
          <button type="button" onClick={handleAddTag} className={styles.addTagBtn}>
            Add Tag
          </button>
        </div>
      </div>
    </div>
  );
}
