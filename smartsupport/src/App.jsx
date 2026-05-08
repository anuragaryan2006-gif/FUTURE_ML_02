import { BrowserRouter, Routes, Route, NavLink, useLocation, Navigate } from 'react-router-dom'
import { useState } from 'react'
import {
  LayoutDashboard, Zap, UploadCloud, BarChart, Info, Search,
  AlignLeft, MessageSquare, Ticket,
} from 'lucide-react'

import Dashboard   from './pages/Dashboard'
import Predictor   from './pages/Predictor'
import DatasetPage from './pages/DatasetPage'
import ModelPerf   from './pages/ModelPerf'
import About       from './pages/About'

const NAV = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard'        },
  { to: '/predict',   icon: Zap,             label: 'Ticket Prediction' },
  { to: '/dataset',   icon: UploadCloud,      label: 'Dataset Upload'   },
  { to: '/models',    icon: BarChart,         label: 'Model Performance' },
  { to: '/about',     icon: Info,             label: 'About Project'    },
]

function AppLayout() {
  const location  = useLocation()
  const [search, setSearch] = useState('')

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#F8F9FF' }}>
      {/* Sidebar */}
      <aside className="w-56 shrink-0 flex flex-col bg-white border-r border-gray-100 shadow-sm z-20">
        <div className="h-16 px-5 flex items-center gap-3 border-b border-gray-50">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 bg-indigo-600">
            <MessageSquare size={18} className="text-white" />
          </div>
          <div>
            <div className="font-bold text-gray-900 text-sm leading-tight">SmartSupport</div>
            <div className="text-gray-400 text-[10px] leading-tight text-nowrap">Ticket Classification System</div>
          </div>
        </div>

        <nav className="flex-1 py-4 overflow-y-auto">
          {NAV.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <Icon size={18} className="shrink-0" />
              <span className="text-sm">{label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Main Area */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-gray-50 flex items-center px-6 gap-4 shrink-0">
          <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors text-gray-400">
            <AlignLeft size={20} />
          </button>
          <div className="flex-1 max-w-md relative ml-2">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search tickets..."
              className="input pl-10 py-2.5 text-sm bg-gray-50 border-gray-100 placeholder:text-gray-400"
            />
          </div>
          <div className="flex-1" />
          <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-sm bg-indigo-600">
            A
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto">
            <Routes>
              <Route path="/"          element={<Navigate to="/dataset" replace />} />
              <Route path="/dashboard" element={<Dashboard  />} />
              <Route path="/predict"   element={<Predictor  />} />
              <Route path="/dataset"   element={<DatasetPage/>} />
              <Route path="/models"    element={<ModelPerf  />} />
              <Route path="/about"     element={<About      />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  )
}
