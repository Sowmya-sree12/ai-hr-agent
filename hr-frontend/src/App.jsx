import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import LandingPage from './pages/LandingPage'
import ResumeUploadPage from './pages/ResumeUploadPage'
import InterviewPage from './pages/InterviewPage'
import HRScreeningPage from './pages/HRScreeningPage'
import SchedulingPage from './pages/SchedulingPage'
import DashboardPage from './pages/DashboardPage'
import ChatbotPage from './pages/ChatbotPage'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/resume-upload" element={<ResumeUploadPage />} />
          <Route path="/interview/:candidateId" element={<InterviewPage />} />
          <Route path="/hr-screening/:candidateId" element={<HRScreeningPage />} />
          <Route path="/scheduling/:candidateId" element={<SchedulingPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/chatbot" element={<ChatbotPage />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
