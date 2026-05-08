import { NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Ticket, Brain, Database, BarChart3,
  Settings, Shield, Users, Code2, ChevronLeft, ChevronRight,
  Zap, Activity,
} from 'lucide-react'
import useAppStore from '../store/useAppStore'

const NAV_ITEMS = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard',        badge: null    },
  { to: '/analyzer',  icon: Ticket,          label: 'Ticket Analyzer',  badge: 'AI'    },
  { to: '/training',  icon: Brain,           label: 'Model Training',   badge: null    },
  { to: '/dataset',   icon: Database,        label: 'Dataset Upload',   badge: null    },
  { to: '/analytics', icon: BarChart3,       label: 'Analytics',        badge: null    },
  { to: '/team',      icon: Users,           label: 'Team',             badge: null    },
  { to: '/admin',     icon: Shield,          label: 'Admin Panel',      badge: null    },
  { to: '/settings',  icon: Settings,        label: 'Settings',         badge: null    },
  { to: '/api-docs',  icon: Code2,           label: 'API Docs',         badge: null    },
]

export default function Sidebar() {
  const { sidebarCollapsed, toggleSidebar } = useAppStore()

  return (
    <motion.aside
      animate={{ width: sidebarCollapsed ? 72 : 240 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="relative flex flex-col h-full shrink-0 overflow-hidden"
      style={{
        background: 'rgba(5,8,20,0.95)',
        borderRight: '1px solid rgba(255,255,255,0.06)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Top logo */}
      <div className="flex items-center gap-3 px-4 py-5 shrink-0">
        <div className="relative shrink-0">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg font-bold"
            style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', boxShadow: '0 0 20px rgba(99,102,241,0.5)' }}>
            <Zap size={18} className="text-white" />
          </div>
          <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-green-400 border-2"
            style={{ borderColor: '#050814', animation: 'pulse 2s infinite' }} />
        </div>
        <AnimatePresence>
          {!sidebarCollapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              <div className="font-bold text-white text-[15px] leading-tight">SupportMind</div>
              <div className="text-[10px] font-medium" style={{ color: '#6366f1' }}>AI Intelligence</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="divider mx-3 my-0" />

      {/* AI Status pill */}
      <AnimatePresence>
        {!sidebarCollapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mx-3 mt-3 mb-1 px-3 py-2 rounded-xl flex items-center gap-2"
            style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)' }}
          >
            <Activity size={12} style={{ color: '#34d399' }} />
            <span className="text-[11px] font-medium" style={{ color: '#94a3b8' }}>AI Engine</span>
            <span className="ml-auto text-[11px] font-semibold" style={{ color: '#34d399' }}>Online</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Nav */}
      <nav className="flex-1 px-2 py-2 space-y-0.5 overflow-y-auto custom-scroll">
        {NAV_ITEMS.map(({ to, icon: Icon, label, badge }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `nav-item ${isActive ? 'active' : ''} ${sidebarCollapsed ? 'justify-center' : ''}`
            }
            title={sidebarCollapsed ? label : ''}
          >
            <Icon size={17} className="shrink-0" />
            <AnimatePresence>
              {!sidebarCollapsed && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  className="flex-1 whitespace-nowrap overflow-hidden"
                >
                  {label}
                </motion.span>
              )}
            </AnimatePresence>
            {badge && !sidebarCollapsed && (
              <span className="px-1.5 py-0.5 rounded text-[9px] font-bold"
                style={{ background: 'rgba(99,102,241,0.2)', color: '#818cf8', border: '1px solid rgba(99,102,241,0.3)' }}>
                {badge}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="divider mx-3 my-0" />

      {/* Footer */}
      <AnimatePresence>
        {!sidebarCollapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="px-4 py-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold shrink-0"
                style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)' }}>A</div>
              <div className="min-w-0">
                <div className="text-[12px] font-semibold text-white truncate">Admin User</div>
                <div className="text-[10px]" style={{ color: '#475569' }}>admin@supportmind.ai</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <button
        onClick={toggleSidebar}
        className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center z-50"
        style={{ background: '#0a0f1e', border: '1px solid rgba(99,102,241,0.4)', color: '#6366f1' }}
      >
        {sidebarCollapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </motion.aside>
  )
}
