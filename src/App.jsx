import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import Approvals from './components/Approvals'
import ActiveRepairs from './components/ActiveRepairs'
import Schedule from './components/Schedule'
import LogRepair from './components/LogRepair'

function AppLayout() {
  const [showLogRepair, setShowLogRepair] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <div className="min-h-screen flex">
      <Sidebar navigate={navigate} currentPath={location.pathname} />
      
      <div className="flex-1 overflow-auto">
        <Routes>
          <Route path="/" element={<Dashboard onLogRepair={() => setShowLogRepair(true)} />} />
          <Route path="/approvals" element={<Approvals onLogRepair={() => setShowLogRepair(true)} />} />
          <Route path="/repairs" element={<ActiveRepairs onLogRepair={() => setShowLogRepair(true)} />} />
          <Route path="/schedule" element={<Schedule onLogRepair={() => setShowLogRepair(true)} />} />
        </Routes>
      </div>

      {showLogRepair && (
        <LogRepair onClose={() => setShowLogRepair(false)} />
      )}
    </div>
  )
}

export default function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  )
}
