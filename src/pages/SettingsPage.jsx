import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
// eslint-disable-next-line no-unused-vars
import { reminderAPI, backupAPI } from '../services/apiService';
import styles from './SettingsPage.module.css';

export default function SettingsPage() {
  const { preferences, updatePreferences, theme, updateTheme, User } = useAppContext();
  const [activeTab, setActiveTab] = useState('appearance');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [backups, setBackups] = useState([]);

  const handlePreferencesChange = (key, value) => {
    const newPreferences = { ...preferences, [key]: value };
    updatePreferences(newPreferences);
    setMessage('✅ Preferences updated');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleThemeChange = (newTheme) => {
    updateTheme(newTheme);
    setMessage('✅ Theme updated');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleCreateBackup = async () => {
    setLoading(true);
    try {
      await backupAPI.createBackup();
      setMessage('✅ Backup created successfully');
      loadBackups();
    } catch (err) {
      setMessage('❌ Failed to create backup');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleExportData = async () => {
    setLoading(true);
    try {
      const response = await backupAPI.exportData();
      const element = document.createElement('a');
      const file = new Blob([JSON.stringify(response.data, null, 2)], { type: 'application/json' });
      element.href = URL.createObjectURL(file);
      element.download = `mynote-export-${new Date().getTime()}.json`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
      setMessage('✅ Data exported successfully');
    } catch (err) {
      setMessage('❌ Failed to export data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadBackups = async () => {
    try {
      const response = await backupAPI.getBackups();
      setBackups(response.data.backups || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (activeTab === 'backup') {
      loadBackups();
    }
  }, [activeTab]);

  return (
    <div className={`${styles.settingsPage} settings-container`} style={{
      '--primary-color': preferences.primaryColor,
      '--accent-color': preferences.accentColor,
    }}>
      <div className={styles.header}>
        <h1>⚙️ Settings</h1>
        {message && <div className={styles.message}>{message}</div>}
      </div>

      <div className={styles.content}>
        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${activeTab === 'appearance' ? styles.active : ''}`}
            onClick={() => setActiveTab('appearance')}
          >
            🎨 Appearance
          </button>
          <button
            className={`${styles.tab} ${activeTab === 'backup' ? styles.active : ''}`}
            onClick={() => setActiveTab('backup')}
          >
            💾 Backup
          </button>
          <button
            className={`${styles.tab} ${activeTab === 'about' ? styles.active : ''}`}
            onClick={() => setActiveTab('about')}
          >
            ℹ️  About
          </button>
        </div>

        <div className={styles.tabContent}>
          {activeTab === 'appearance' && (
            <div className={styles.section}>
              <h2>Appearance Settings</h2>

              <div className={styles.setting}>
                <label>Theme</label>
                <div className={styles.themeButtons}>
                  <button
                    className={`${styles.themeBtn} ${theme === 'light' ? styles.active : ''}`}
                    onClick={() => handleThemeChange('light')}
                  >
                    ☀️  Light
                  </button>
                  <button
                    className={`${styles.themeBtn} ${theme === 'dark' ? styles.active : ''}`}
                    onClick={() => handleThemeChange('dark')}
                  >
                    🌙 Dark
                  </button>
                </div>
              </div>

              <div className={styles.setting}>
                <label htmlFor="primary">Primary Color</label>
                <div className={styles.colorInput}>
                  <input
                    id="primary"
                    type="color"
                    value={preferences.primaryColor}
                    onChange={(e) => handlePreferencesChange('primaryColor', e.target.value)}
                  />
                  <span>{preferences.primaryColor}</span>
                </div>
              </div>

              <div className={styles.setting}>
                <label htmlFor="accent">Accent Color</label>
                <div className={styles.colorInput}>
                  <input
                    id="accent"
                    type="color"
                    value={preferences.accentColor}
                    onChange={(e) => handlePreferencesChange('accentColor', e.target.value)}
                  />
                  <span>{preferences.accentColor}</span>
                </div>
              </div>

              <div className={styles.setting}>
                <label htmlFor="fontSize">Font Size: {preferences.fontSize}px</label>
                <input
                  id="fontSize"
                  type="range"
                  min="10"
                  max="24"
                  value={preferences.fontSize}
                  onChange={(e) => handlePreferencesChange('fontSize', parseInt(e.target.value))}
                  className={styles.slider}
                />
              </div>

              <div className={styles.setting}>
                <label htmlFor="fontFamily">Font Family</label>
                <select
                  id="fontFamily"
                  value={preferences.fontFamily}
                  onChange={(e) => handlePreferencesChange('fontFamily', e.target.value)}
                  className={styles.select}
                >
                  <option value="Arial">Arial</option>
                  <option value="Times New Roman">Times New Roman</option>
                  <option value="Courier New">Courier New</option>
                  <option value="Georgia">Georgia</option>
                  <option value="Verdana">Verdana</option>
                </select>
              </div>

              <div className={styles.setting}>
                <label htmlFor="lineHeight">Line Height: {preferences.lineHeight}</label>
                <input
                  id="lineHeight"
                  type="range"
                  min="1"
                  max="2.5"
                  step="0.1"
                  value={preferences.lineHeight}
                  onChange={(e) => handlePreferencesChange('lineHeight', parseFloat(e.target.value))}
                  className={styles.slider}
                />
              </div>

              <div className={styles.setting}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={preferences.notifications}
                    onChange={(e) => handlePreferencesChange('notifications', e.target.checked)}
                  />
                  <span>Enable Notifications</span>
                </label>
              </div>

              <div className={styles.setting}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={preferences.autoBackup}
                    onChange={(e) => handlePreferencesChange('autoBackup', e.target.checked)}
                  />
                  <span>Auto Backup</span>
                </label>
              </div>
            </div>
          )}

          {activeTab === 'backup' && (
            <div className={styles.section}>
              <h2>Backup & Export</h2>

              <div className={styles.backupActions}>
                <button
                  className={styles.actionBtn}
                  onClick={handleCreateBackup}
                  disabled={loading}
                >
                  💾 {loading ? 'Creating Backup...' : 'Create Backup'}
                </button>
                <button
                  className={styles.actionBtn}
                  onClick={handleExportData}
                  disabled={loading}
                >
                  📥 {loading ? 'Exporting...' : 'Export All Data'}
                </button>
              </div>

              <h3>Recent Backups:</h3>
              {backups.length === 0 ? (
                <p className={styles.noData}>No backups yet</p>
              ) : (
                <div className={styles.backupsList}>
                  {backups.map((backup, index) => (
                    <div key={index} className={styles.backupItem}>
                      <div>
                        <p className={styles.backupName}>{backup.filename}</p>
                        <p className={styles.backupInfo}>
                          {new Date(backup.createdAt).toLocaleString()} • {(backup.size / 1024).toFixed(2)} KB
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'about' && (
            <div className={styles.section}>
              <h2>About MyNote</h2>
              <div className={styles.aboutContent}>
                <p><strong>Version:</strong> 2.0.0</p>
                <p><strong>Last Updated:</strong> 2024</p>
                <p className={styles.description}>
                  MyNote is a comprehensive note-taking application that allows you to create, organize, and manage your notes efficiently. With features like tasks, reminders, customization, and backups, MyNote is your perfect companion for personal and professional note-taking.
                </p>
                <h3>Features:</h3>
                <ul>
                  <li>✅ Create and edit rich notes</li>
                  <li>✅ Organize notes with categories and tags</li>
                  <li>✅ Task management with priorities</li>
                  <li>✅ Reminders and notifications</li>
                  <li>✅ Customizable themes and fonts</li>
                  <li>✅ Backup and export functionality</li>
                  <li>✅ Cloud synchronization</li>
                  <li>✅ Spell check and grammar suggestions</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
