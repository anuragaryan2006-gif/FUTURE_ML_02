import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import TicketAnalyzer from './pages/TicketAnalyzer'
import ModelTraining from './pages/ModelTraining'
import DatasetUpload from './pages/DatasetUpload'
import Analytics from './pages/Analytics'
import Settings from './pages/Settings'
import AdminPanel from './pages/AdminPanel'
import TeamManagement from './pages/TeamManagement'
import APIDocumentation from './pages/APIDocumentation'

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] } },
  exit:    { opacity: 0, y: -8,  transition: { duration: 0.2 } },
}

function AppLayout() {
  const location = useLocation()
  const isLanding = location.pathname === '/'

  if (isLanding) {
    return (
      <AnimatePresence mode="wait">
        <motion.div key="landing" variants={pageVariants} initial="initial" animate="animate" exit="exit">
          <Landing />
        </motion.div>
      </AnimatePresence>
    )
  }

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto custom-scroll p-6" style={{ background: 'var(--bg-primary)' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="max-w-[1600px] mx-auto"
            >
              <Routes location={location}>
                <Route path="/dashboard"    element={<Dashboard />} />
                <Route path="/analyzer"     element={<TicketAnalyzer />} />
                <Route path="/training"     element={<ModelTraining />} />
                <Route path="/dataset"      element={<DatasetUpload />} />
                <Route path="/analytics"    element={<Analytics />} />
                <Route path="/settings"     element={<Settings />} />
                <Route path="/admin"        element={<AdminPanel />} />
                <Route path="/team"         element={<TeamManagement />} />
                <Route path="/api-docs"     element={<APIDocumentation />} />
                <Route path="*"             element={<Dashboard />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<AppLayout />} />
      </Routes>
    </BrowserRouter>
  )
}
