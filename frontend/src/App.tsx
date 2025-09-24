import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from '@/components/ui/toaster'
import Layout from '@/components/layout/Layout'
import ChatPage from '@/pages/ChatPage'
import LandingPage from '@/pages/LandingPage'
import ProtectedRoute from '@/components/ProtectedRoute'
import MeetingsPage from '@/pages/MeetingsPage'
import NotesPage from '@/pages/NotesPage'
import LeadsPage from '@/pages/LeadsPage'
import './App.css'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background font-sans antialiased">
        <Layout>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/chat" element={<ProtectedRoute><ChatPage /></ProtectedRoute>} />
            <Route path="/meetings" element={<ProtectedRoute><MeetingsPage /></ProtectedRoute>} />
            <Route path="/notes" element={<ProtectedRoute><NotesPage /></ProtectedRoute>} />
            <Route path="/leads" element={<ProtectedRoute><LeadsPage /></ProtectedRoute>} />
          </Routes>
        </Layout>
        <Toaster />
      </div>
    </Router>
  )
}

export default App
