import { useState } from 'react'
import { motion } from 'framer-motion'
import { Shield, Users, Activity, AlertTriangle, CheckCircle, Clock, Eye, Lock } from 'lucide-react'
import GlowCard from '../components/GlowCard'

const AUDIT_LOGS = [
  { user: 'admin@acme.com',   action: 'Updated AI model to Random Forest',      time: '2m ago',  type: 'info'    },
  { user: 'sarah@acme.com',   action: 'Exported ticket report Q1-2025',         time: '14m ago', type: 'info'    },
  { user: 'unknown',          action: 'Failed login attempt from 185.22.x.x',   time: '31m ago', type: 'danger'  },
  { user: 'admin@acme.com',   action: 'Created new user: mike@acme.com',        time: '1h ago',  type: 'success' },
  { user: 'mike@acme.com',    action: 'Accessed admin panel',                   time: '2h ago',  type: 'warning' },
  { user: 'system',           action: 'Automated model retraining completed',   time: '3h ago',  type: 'success' },
  { user: 'sarah@acme.com',   action: 'Bulk-classified 312 tickets',            time: '4h ago',  type: 'info'    },
  { user: 'admin@acme.com',   action: 'Changed SLA policy for Critical tier',   time: '5h ago',  type: 'warning' },
  { user: 'system',           action: 'Daily backup completed successfully',     time: '6h ago',  type: 'success' },
  { user: 'unknown',          action: 'Rate limit exceeded on /api/classify',   time: '8h ago',  type: 'danger'  },
]

const ROLES = [
  { name: 'Super Admin', perms: ['Full system access', 'User management', 'Model training', 'API access', 'Audit logs'], color: '#ef4444' },
  { name: 'Admin',       perms: ['Dashboard access', 'Model training', 'Dataset upload', 'Team management'],             color: '#f59e0b' },
  { name: 'Agent',       perms: ['Ticket analyzer', 'Analytics view', 'Basic dashboard'],                                color: '#6366f1' },
  { name: 'Viewer',      perms: ['Dashboard view only', 'Analytics read-only'],                                          color: '#94a3b8' },
]

const TYPE_COLORS = { info: '#6366f1', danger: '#ef4444', success: '#10b981', warning: '#f59e0b' }
const TYPE_BG     = { info: 'rgba(99,102,241,0.08)', danger: 'rgba(239,68,68,0.08)', success: 'rgba(16,185,129,0.08)', warning: 'rgba(245,158,11,0.08)' }

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Shield size={22} style={{ color: '#8b5cf6' }} /> Admin Control Center
        </h2>
        <p className="text-sm mt-0.5" style={{ color: '#475569' }}>System health, user roles, and security audit logs</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 p-1 rounded-xl w-fit" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
        {[['overview','Overview'],['roles','Roles & Permissions'],['audit','Audit Log'],['system','System Health']].map(([key, label]) => (
          <button key={key} onClick={() => setActiveTab(key)}
            className="px-4 py-1.5 rounded-lg text-sm font-medium transition-all"
            style={{
              background: activeTab === key ? 'rgba(99,102,241,0.25)' : 'transparent',
              color: activeTab === key ? '#a5b4fc' : '#475569',
            }}>
            {label}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Users,         label: 'Total Users',    val: '24',    color: '#6366f1' },
              { icon: Shield,        label: 'Active Admins',  val: '3',     color: '#f59e0b' },
              { icon: AlertTriangle, label: 'Security Alerts',val: '2',     color: '#ef4444' },
              { icon: CheckCircle,   label: 'System Uptime',  val: '99.9%', color: '#10b981' },
            ].map((s, i) => (
              <GlowCard key={i} className="p-4" glowColor={`${s.color}25`}>
                <s.icon size={20} style={{ color: s.color }} className="mb-3" />
                <div className="text-2xl font-black font-mono" style={{ color: s.color }}>{s.val}</div>
                <div className="text-[11px] mt-1" style={{ color: '#475569' }}>{s.label}</div>
              </GlowCard>
            ))}
          </div>

          {/* Recent audit preview */}
          <GlowCard className="p-5">
            <h3 className="text-sm font-semibold text-white mb-4">Recent Activity</h3>
            <div className="space-y-2">
              {AUDIT_LOGS.slice(0, 5).map((log, i) => (
                <div key={i} className="flex items-start gap-3 p-2.5 rounded-xl"
                  style={{ background: TYPE_BG[log.type] || 'rgba(255,255,255,0.03)' }}>
                  <div className="w-2 h-2 rounded-full mt-1.5 shrink-0"
                    style={{ background: TYPE_COLORS[log.type], boxShadow: `0 0 6px ${TYPE_COLORS[log.type]}` }} />
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] font-semibold" style={{ color: TYPE_COLORS[log.type] }}>{log.user}</span>
                    <span className="text-[11px] ml-2" style={{ color: '#64748b' }}>{log.action}</span>
                  </div>
                  <span className="text-[10px] shrink-0" style={{ color: '#334155' }}>{log.time}</span>
                </div>
              ))}
            </div>
          </GlowCard>
        </motion.div>
      )}

      {activeTab === 'roles' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ROLES.map((role, i) => (
            <GlowCard key={i} className="p-5" glowColor={`${role.color}20`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ background: `${role.color}18`, border: `1px solid ${role.color}30` }}>
                  <Lock size={16} style={{ color: role.color }} />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{role.name}</p>
                  <p className="text-[10px]" style={{ color: '#334155' }}>{role.perms.length} permissions</p>
                </div>
              </div>
              <div className="space-y-2">
                {role.perms.map((perm, j) => (
                  <div key={j} className="flex items-center gap-2 text-[12px]">
                    <CheckCircle size={12} style={{ color: role.color }} />
                    <span style={{ color: '#64748b' }}>{perm}</span>
                  </div>
                ))}
              </div>
              <button className="mt-4 w-full py-2 rounded-xl text-[12px] font-semibold transition-all"
                style={{ background: `${role.color}12`, color: role.color, border: `1px solid ${role.color}30` }}>
                Edit Role
              </button>
            </GlowCard>
          ))}
        </motion.div>
      )}

      {activeTab === 'audit' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <GlowCard className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <Eye size={14} style={{ color: '#6366f1' }} /> Full Audit Log
              </h3>
              <span className="text-[11px]" style={{ color: '#334155' }}>Last 24 hours</span>
            </div>
            <div className="space-y-2">
              {AUDIT_LOGS.map((log, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
                  className="flex items-start gap-3 p-3 rounded-xl"
                  style={{ background: TYPE_BG[log.type], border: `1px solid ${TYPE_COLORS[log.type]}18` }}>
                  <div className="w-2 h-2 rounded-full mt-1.5 shrink-0"
                    style={{ background: TYPE_COLORS[log.type] }} />
                  <div className="flex-1 min-w-0">
                    <span className="text-[12px] font-semibold" style={{ color: TYPE_COLORS[log.type] }}>{log.user}</span>
                    <p className="text-[11px] mt-0.5" style={{ color: '#64748b' }}>{log.action}</p>
                  </div>
                  <span className="text-[10px] shrink-0" style={{ color: '#334155' }}>{log.time}</span>
                </motion.div>
              ))}
            </div>
          </GlowCard>
        </motion.div>
      )}

      {activeTab === 'system' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { label: 'API Server',       status: 'Operational', uptime: '99.9%', color: '#10b981' },
              { label: 'AI Inference',     status: 'Operational', uptime: '99.7%', color: '#10b981' },
              { label: 'Database',         status: 'Operational', uptime: '100%',  color: '#10b981' },
              { label: 'Notification Svc', status: 'Degraded',    uptime: '94.2%', color: '#f59e0b' },
            ].map((svc, i) => (
              <GlowCard key={i} className="p-4" glowColor={`${svc.color}20`}>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-white">{svc.label}</span>
                  <span className="badge text-[10px]"
                    style={{ background: `${svc.color}15`, color: svc.color, border: `1px solid ${svc.color}30` }}>
                    {svc.status}
                  </span>
                </div>
                <div className="text-2xl font-black font-mono mb-1" style={{ color: svc.color }}>{svc.uptime}</div>
                <div className="text-[10px]" style={{ color: '#334155' }}>30-day uptime</div>
                <div className="progress-bar mt-3">
                  <motion.div className="progress-fill" style={{ background: svc.color }}
                    initial={{ width: 0 }} animate={{ width: svc.uptime }} transition={{ duration: 0.8, delay: i * 0.1 }} />
                </div>
              </GlowCard>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  )
}
