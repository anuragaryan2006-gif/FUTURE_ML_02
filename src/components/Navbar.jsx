import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Bell, Search, Command, X, CheckCheck } from 'lucide-react'
import useAppStore from '../store/useAppStore'

const PAGE_TITLES = {
  '/dashboard': { title: 'AI Dashboard',       sub: 'Real-time intelligence overview' },
  '/analyzer':  { title: 'Ticket Analyzer',    sub: 'AI-powered ticket classification' },
  '/training':  { title: 'Model Training',     sub: 'Train & compare ML models' },
  '/dataset':   { title: 'Dataset Upload',     sub: 'Import & manage ticket datasets' },
  '/analytics': { title: 'Analytics',          sub: 'Deep insights & trends' },
  '/team':      { title: 'Team Management',    sub: 'Agent workload & routing' },
  '/admin':     { title: 'Admin Panel',        sub: 'System control & audit logs' },
  '/settings':  { title: 'Settings',           sub: 'Platform configuration' },
  '/api-docs':  { title: 'API Documentation',  sub: 'REST API reference' },
}

const NOTIFICATION_COLORS = {
  critical: '#ef4444',
  warning:  '#f59e0b',
  info:     '#6366f1',
  success:  '#10b981',
  danger:   '#ef4444',
}

export default function Navbar() {
  const location = useLocation()
  const { notifications, markNotificationRead, unreadCount } = useAppStore()
  const [showNotifs, setShowNotifs] = useState(false)
  const [searchVal, setSearchVal] = useState('')

  const page = PAGE_TITLES[location.pathname] || { title: 'SupportMind', sub: '' }
  const unread = notifications.filter(n => !n.read).length

  return (
    <header className="relative shrink-0 flex items-center gap-4 px-6 py-3 z-30"
      style={{ background: 'rgba(3,7,18,0.8)', borderBottom: '1px solid rgba(255,255,255,0.06)', backdropFilter: 'blur(20px)' }}>

      {/* Page title */}
      <div className="flex-1 min-w-0">
        <h1 className="text-[15px] font-semibold text-white leading-tight truncate">{page.title}</h1>
        <p className="text-[11px] truncate" style={{ color: '#475569' }}>{page.sub}</p>
      </div>

      {/* Search bar */}
      <div className="relative hidden md:flex items-center">
        <Search size={14} className="absolute left-3" style={{ color: '#475569' }} />
        <input
          value={searchVal}
          onChange={e => setSearchVal(e.target.value)}
          placeholder="Search tickets…"
          className="pl-8 pr-10 py-2 text-[13px] rounded-xl w-52 outline-none transition-all"
          style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.08)',
            color: '#f8fafc',
          }}
          onFocus={e => { e.target.style.borderColor = 'rgba(99,102,241,0.5)'; e.target.style.background = 'rgba(99,102,241,0.07)' }}
          onBlur={e  => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.background = 'rgba(255,255,255,0.05)' }}
        />
        <div className="absolute right-2 flex items-center gap-0.5 pointer-events-none">
          <Command size={9} style={{ color: '#475569' }} />
          <span className="text-[10px]" style={{ color: '#475569' }}>K</span>
        </div>
      </div>

      {/* AI Live indicator */}
      <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl"
        style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}>
        <span className="w-2 h-2 rounded-full bg-green-400" style={{ animation: 'pulse 1.5s infinite' }} />
        <span className="text-[11px] font-medium" style={{ color: '#34d399' }}>AI Active</span>
      </div>

      {/* Notifications */}
      <div className="relative">
        <button
          onClick={() => setShowNotifs(v => !v)}
          className="relative p-2 rounded-xl transition-all"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <Bell size={16} style={{ color: '#94a3b8' }} />
          {unread > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold text-white"
              style={{ background: '#ef4444' }}>
              {unread}
            </span>
          )}
        </button>

        <AnimatePresence>
          {showNotifs && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute right-0 top-12 w-80 rounded-2xl overflow-hidden z-50"
              style={{ background: 'rgba(10,15,30,0.98)', border: '1px solid rgba(99,102,241,0.2)', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}
            >
              <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                <span className="text-sm font-semibold text-white">Notifications</span>
                <button onClick={() => setShowNotifs(false)}><X size={14} style={{ color: '#475569' }} /></button>
              </div>
              <div className="max-h-72 overflow-y-auto custom-scroll">
                {notifications.map(n => (
                  <div
                    key={n.id}
                    onClick={() => markNotificationRead(n.id)}
                    className="flex gap-3 px-4 py-3 cursor-pointer transition-all"
                    style={{
                      background: n.read ? 'transparent' : 'rgba(99,102,241,0.05)',
                      borderBottom: '1px solid rgba(255,255,255,0.04)',
                    }}
                  >
                    <div className="w-2 h-2 rounded-full mt-1.5 shrink-0"
                      style={{ background: NOTIFICATION_COLORS[n.type] || '#6366f1', opacity: n.read ? 0.3 : 1 }} />
                    <div>
                      <p className="text-[12px] leading-snug" style={{ color: n.read ? '#475569' : '#cbd5e1' }}>{n.message}</p>
                      <p className="text-[10px] mt-0.5" style={{ color: '#334155' }}>{n.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-4 py-2.5 flex items-center justify-center" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <button className="flex items-center gap-1.5 text-[11px]" style={{ color: '#6366f1' }}>
                  <CheckCheck size={12} /> Mark all as read
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Avatar */}
      <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold shrink-0 cursor-pointer"
        style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', boxShadow: '0 0 12px rgba(99,102,241,0.4)' }}>
        A
      </div>
    </header>
  )
}
