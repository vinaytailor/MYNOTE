import React, { createContext, useState, useContext, useEffect } from 'react';

const AppContext = createContext();

export const UseAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('UseAppContext must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [theme, setTheme] = useState('light');
  const [preferences, setPreferences] = useState({
    fontSize: 14,
    fontFamily: 'Arial',
    primaryColor: '#2196F3',
    accentColor: '#FF9800',
  });

  // Initialize from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem('userData');
    const storedTheme = localStorage.getItem('theme') || 'light';
    const storedPreferences = localStorage.getItem('preferences');

    if (storedUser) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setUser(JSON.parse(storedUser));
    }
    setTheme(storedTheme);
    if (storedPreferences) {
      setPreferences(JSON.parse(storedPreferences));
    }
  }, []);

  // Save preferences to localStorage
  const updatePreferences = (newPreferences) => {
    setPreferences(newPreferences);
    localStorage.setItem('preferences', JSON.stringify(newPreferences));
  };

  // Update theme
  const updateTheme = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  // Login user
  const login = (userData, token) => {
    setUser(userData);
    localStorage.setItem('userData', JSON.stringify(userData));
    localStorage.setItem('token', token);
  };

  // Logout user
  const logout = () => {
    setUser(null);
    localStorage.removeItem('userData');
    localStorage.removeItem('token');
  };

  const value = {
    user,
    setUser,
    isLoading,
    setIsLoading,
    theme,
    updateTheme,
    preferences,
    updatePreferences,
    login,
    logout,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
