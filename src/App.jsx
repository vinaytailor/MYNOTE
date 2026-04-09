import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import { ProtectedRoute, PublicRoute } from './components/ProtectedRoute'
import Home from './pages/Home'
import Profile from './pages/Profile'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import NoteEditor from './pages/NoteEditor'
import TaskManager from './pages/TaskManager'
import SettingsPage from './pages/SettingsPage'
import './App.css'

export default function App() {
  return (
    <AppProvider>
      <div className="app">
        <Routes>
          <Route path='/login' element={<PublicRoute><Login /></PublicRoute>} />
          <Route path='/register' element={<PublicRoute><SignUp /></PublicRoute>} />
          
          <Route path='/' element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path='/note/new' element={<ProtectedRoute><NoteEditor /></ProtectedRoute>} />
          <Route path='/note/:id' element={<ProtectedRoute><NoteEditor /></ProtectedRoute>} />
          <Route path='/tasks' element={<ProtectedRoute><TaskManager /></ProtectedRoute>} />
          <Route path='/settings' element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />
          <Route path='/profile/:id' element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          
          <Route path='*' element={<div style={{ padding: '24px', textAlign: 'center' }}>404 - Page Not Found</div>} />
        </Routes>
      </div>
    </AppProvider>
  )
}
