import { useState } from 'react'
import { motion } from 'framer-motion'
import { Users, Star, TrendingUp, Zap, Circle, Award } from 'lucide-react'
import GlowCard from '../components/GlowCard'
import { TEAM_MEMBERS } from '../lib/mockData'

const STATUS_COLOR = { online: '#10b981', away: '#f59e0b', offline: '#475569' }

const ROUTING_RULES = [
  { condition: 'Priority = Critical',           action: 'Route to Senior Agents',     active: true  },
  { condition: 'Category = Security Concerns',  action: 'Route to Security Team',     active: true  },
  { condition: 'Category = Billing Issues',     action: 'Route to Billing Dept',      active: true  },
  { condition: 'Sentiment = Highly Negative',   action: 'Flag for Immediate Review',  active: true  },
  { condition: 'Agent workload > 80%',          action: 'Auto-balance to free agent', active: false },
]

export default function TeamManagement() {
  const [selected, setSelected] = useState(null)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Users size={22} style={{ color: '#8b5cf6' }} /> Team Management
        </h2>
        <p className="text-sm mt-0.5" style={{ color: '#475569' }}>
          Agent workload, performance scoring, and AI ticket routing
        </p>
      </div>

      {/* Summary row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Agents',   val: '14', color: '#6366f1', icon: Users        },
          { label: 'Online Now',     val: '9',  color: '#10b981', icon: Circle       },
          { label: 'Avg Score',      val: '91', color: '#f59e0b', icon: Star         },
          { label: 'Tickets Today',  val: '259',color: '#8b5cf6', icon: TrendingUp   },
        ].map((s, i) => (
          <GlowCard key={i} className="p-4" glowColor={`${s.color}25`}>
            <s.icon size={18} style={{ color: s.color }} className="mb-2" />
            <div className="text-2xl font-black font-mono" style={{ color: s.color }}>{s.val}</div>
            <div className="text-[11px] mt-0.5" style={{ color: '#475569' }}>{s.label}</div>
          </GlowCard>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Agent list */}
        <div className="xl:col-span-2">
          <GlowCard className="p-5">
            <h3 className="text-sm font-semibold text-white mb-4">Agent Workload</h3>
            <div className="space-y-3">
              {TEAM_MEMBERS.map((agent, i) => {
                const workloadPct = Math.round((agent.tickets / 70) * 100)
                const isSelected  = selected === agent.id
                return (
                  <motion.div
                    key={agent.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    onClick={() => setSelected(isSelected ? null : agent.id)}
                    className="p-4 rounded-xl cursor-pointer transition-all"
                    style={{
                      background: isSelected ? 'rgba(99,102,241,0.12)' : 'rgba(255,255,255,0.03)',
                      border: `1px solid ${isSelected ? 'rgba(99,102,241,0.35)' : 'rgba(255,255,255,0.06)'}`,
                    }}
                  >
                    <div className="flex items-center gap-3">
                      {/* Avatar */}
                      <div className="relative shrink-0">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold"
                          style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)' }}>
                          {agent.avatar}
                        </div>
                        <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2"
                          style={{ background: STATUS_COLOR[agent.status], borderColor: '#0a0f1e' }} />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-white">{agent.name}</span>
                          {agent.score >= 95 && <Award size={12} style={{ color: '#fbbf24' }} />}
                        </div>
                        <div className="text-[11px]" style={{ color: '#475569' }}>
                          {agent.role} · {agent.dept}
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="text-right shrink-0">
                        <div className="text-sm font-bold font-mono" style={{ color: '#a5b4fc' }}>
                          {agent.tickets}
                        </div>
                        <div className="text-[10px]" style={{ color: '#334155' }}>tickets</div>
                      </div>

                      {/* Score */}
                      <div className="text-right shrink-0 w-14">
                        <div className="text-sm font-black font-mono"
                          style={{ color: agent.score >= 92 ? '#10b981' : agent.score >= 85 ? '#f59e0b' : '#f87171' }}>
                          {agent.score}%
                        </div>
                        <div className="text-[10px]" style={{ color: '#334155' }}>score</div>
                      </div>
                    </div>

                    {/* Workload bar */}
                    <div className="mt-3">
                      <div className="flex justify-between text-[10px] mb-1">
                        <span style={{ color: '#334155' }}>Workload</span>
                        <span style={{ color: workloadPct > 80 ? '#f87171' : '#94a3b8' }}>{workloadPct}%</span>
                      </div>
                      <div className="progress-bar">
                        <motion.div
                          className="progress-fill"
                          style={{ background: workloadPct > 80 ? '#ef4444' : workloadPct > 60 ? '#f59e0b' : '#6366f1' }}
                          initial={{ width: 0 }}
                          animate={{ width: `${workloadPct}%` }}
                          transition={{ duration: 0.8, delay: i * 0.08 }}
                        />
                      </div>
                    </div>

                    {/* Expanded detail */}
                    {isSelected && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mt-3 pt-3 grid grid-cols-3 gap-2"
                        style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
                      >
                        {[
                          { label: 'Resolved', val: agent.resolved },
                          { label: 'In Queue',  val: agent.tickets - agent.resolved },
                          { label: 'CSAT',      val: `${agent.score}%` },
                        ].map((stat, j) => (
                          <div key={j} className="text-center p-2 rounded-lg"
                            style={{ background: 'rgba(99,102,241,0.08)' }}>
                            <div className="text-base font-bold font-mono text-white">{stat.val}</div>
                            <div className="text-[10px]" style={{ color: '#475569' }}>{stat.label}</div>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </motion.div>
                )
              })}
            </div>
          </GlowCard>
        </div>

        {/* Routing Rules */}
        <div className="space-y-4">
          <GlowCard className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Zap size={15} style={{ color: '#f59e0b' }} />
              <h3 className="text-sm font-semibold text-white">AI Routing Rules</h3>
            </div>
            <div className="space-y-3">
              {ROUTING_RULES.map((rule, i) => (
                <div key={i} className="p-3 rounded-xl"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <span className="text-[11px] font-medium text-white leading-snug">{rule.condition}</span>
                    <div className="w-8 h-4 rounded-full relative shrink-0 mt-0.5"
                      style={{ background: rule.active ? '#4f46e5' : 'rgba(255,255,255,0.1)' }}>
                      <div className="absolute top-0.5 w-3 h-3 rounded-full bg-white"
                        style={{ left: rule.active ? '13px' : '2px', transition: 'left 0.2s' }} />
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-[10px]" style={{ color: '#6366f1' }}>
                    <span>→</span>
                    <span>{rule.action}</span>
                  </div>
                </div>
              ))}
              <button className="w-full py-2 rounded-xl text-[12px] font-semibold mt-1"
                style={{ background: 'rgba(99,102,241,0.1)', color: '#818cf8', border: '1px solid rgba(99,102,241,0.2)' }}>
                + Add Routing Rule
              </button>
            </div>
          </GlowCard>

          {/* Top performer */}
          <GlowCard className="p-5" glowColor="rgba(251,191,36,0.2)">
            <div className="flex items-center gap-2 mb-3">
              <Award size={15} style={{ color: '#fbbf24' }} />
              <h3 className="text-sm font-semibold text-white">Top Performer</h3>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-base font-bold"
                style={{ background: 'linear-gradient(135deg,#fbbf24,#f59e0b)', boxShadow: '0 0 20px rgba(251,191,36,0.3)' }}>
                AT
              </div>
              <div>
                <p className="text-sm font-bold text-white">Alex Thompson</p>
                <p className="text-[11px]" style={{ color: '#475569' }}>Security Analyst</p>
                <p className="text-lg font-black mt-0.5" style={{ color: '#fbbf24' }}>97% <span className="text-[11px] font-normal">CSAT</span></p>
              </div>
            </div>
          </GlowCard>
        </div>
      </div>
    </div>
  )
}
