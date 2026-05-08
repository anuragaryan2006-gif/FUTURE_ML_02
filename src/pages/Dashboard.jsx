import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Ticket, AlertTriangle, CheckCircle, Clock, Brain, TrendingUp,
  Users, Zap, RefreshCw, ArrowUpRight,
} from 'lucide-react'
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend,
} from 'recharts'
import StatCard from '../components/StatCard'
import GlowCard from '../components/GlowCard'
import ActivityFeed from '../components/ActivityFeed'
import {
  DASHBOARD_STATS, TICKET_TREND_DATA, CATEGORY_DIST_DATA,
  PRIORITY_DIST_DATA, SENTIMENT_TREND, DEPARTMENT_WORKLOAD, AI_INSIGHTS,
} from '../lib/mockData'

const INSIGHT_COLORS = {
  warning: { bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.25)', text: '#fbbf24' },
  danger:  { bg: 'rgba(239,68,68,0.1)',  border: 'rgba(239,68,68,0.25)',  text: '#f87171' },
  info:    { bg: 'rgba(99,102,241,0.1)', border: 'rgba(99,102,241,0.25)', text: '#818cf8' },
  success: { bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.25)', text: '#34d399' },
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="glass rounded-xl px-3 py-2 text-xs" style={{ border: '1px solid rgba(99,102,241,0.3)' }}>
      <p className="font-semibold text-white mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }}>{p.name}: <strong>{p.value}</strong></p>
      ))}
    </div>
  )
}

export default function Dashboard() {
  const [liveCount, setLiveCount] = useState(DASHBOARD_STATS.totalTickets)
  const [refreshing, setRefreshing] = useState(false)

  // Simulate live ticket count
  useEffect(() => {
    const timer = setInterval(() => {
      setLiveCount(c => c + Math.floor(Math.random() * 3))
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  const handleRefresh = () => {
    setRefreshing(true)
    setTimeout(() => setRefreshing(false), 1200)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">Good evening, Admin 👋</h2>
          <p className="text-sm mt-0.5" style={{ color: '#475569' }}>Here's what's happening with your support queue</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={handleRefresh}
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition-all btn-ghost">
            <RefreshCw size={14} className={refreshing ? 'animate-spin' : ''} />
            Refresh
          </button>
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm"
            style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)', color: '#34d399' }}>
            <span className="w-2 h-2 rounded-full bg-green-400" style={{ animation: 'pulse 1.5s infinite' }} />
            Live
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Ticket}       label="Total Tickets"      value={liveCount.toLocaleString()} sub="All time"             trend="up"   trendVal="+12%"  color="#6366f1" delay={0}    />
        <StatCard icon={AlertTriangle} label="Critical Tickets"  value={DASHBOARD_STATS.criticalTickets}    sub="Needs attention"    trend="up"   trendVal="+3"    color="#ef4444" delay={0.05} />
        <StatCard icon={CheckCircle}   label="Resolved Today"    value={DASHBOARD_STATS.resolvedToday}      sub="Last 24 hours"      trend="up"   trendVal="+8%"   color="#10b981" delay={0.1}  />
        <StatCard icon={Brain}         label="AI Accuracy"       value={`${DASHBOARD_STATS.aiAccuracy}%`}   sub="Model: Random Forest" trend="up" trendVal="+0.3%" color="#8b5cf6" delay={0.15} />
        <StatCard icon={Clock}         label="Avg Response Time" value={DASHBOARD_STATS.avgResponseTime}    sub="Target: < 4h"       trend="down" trendVal="-18%"  color="#06b6d4" delay={0.2}  />
        <StatCard icon={TrendingUp}    label="CSAT Score"        value={`${DASHBOARD_STATS.customerSatisfaction}%`} sub="Customer satisfaction" trend="up" trendVal="+2.1%" color="#f59e0b" delay={0.25} />
        <StatCard icon={Users}         label="Open Tickets"      value={DASHBOARD_STATS.openTickets}        sub="In queue"           trend="down" trendVal="-5%"   color="#a78bfa" delay={0.3}  />
        <StatCard icon={Zap}           label="SLA Breach Risk"   value={`${DASHBOARD_STATS.slaBreachRisk}`} sub="Tickets at risk"    trend="up"   trendVal="+2"    color="#fb923c" delay={0.35} />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Ticket Trend */}
        <GlowCard className="lg:col-span-2 p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-sm font-semibold text-white">Ticket Volume Trend</h3>
              <p className="text-[11px] mt-0.5" style={{ color: '#475569' }}>Last 8 days</p>
            </div>
            <div className="flex gap-3 text-[11px]">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-indigo-500 inline-block" />Total</span>
              <span className="flex items-center gap-1" style={{ color: '#64748b' }}><span className="w-2 h-2 rounded-full bg-green-500 inline-block" />Resolved</span>
              <span className="flex items-center gap-1" style={{ color: '#64748b' }}><span className="w-2 h-2 rounded-full bg-red-500 inline-block" />Critical</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={TICKET_TREND_DATA} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="gradTotal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}   />
                </linearGradient>
                <linearGradient id="gradResolved" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#10b981" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}   />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="date" tick={{ fill: '#334155', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#334155', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="tickets"  name="Total"    stroke="#6366f1" fill="url(#gradTotal)"   strokeWidth={2} dot={false} />
              <Area type="monotone" dataKey="resolved" name="Resolved" stroke="#10b981" fill="url(#gradResolved)" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="critical" name="Critical" stroke="#ef4444" strokeWidth={1.5} dot={false} strokeDasharray="4 2" />
            </AreaChart>
          </ResponsiveContainer>
        </GlowCard>

        {/* Category Pie */}
        <GlowCard className="p-5">
          <h3 className="text-sm font-semibold text-white mb-1">Ticket Categories</h3>
          <p className="text-[11px] mb-4" style={{ color: '#475569' }}>AI classification breakdown</p>
          <ResponsiveContainer width="100%" height={150}>
            <PieChart>
              <Pie data={CATEGORY_DIST_DATA} cx="50%" cy="50%" innerRadius={45} outerRadius={70}
                dataKey="value" paddingAngle={3}>
                {CATEGORY_DIST_DATA.map((entry, i) => (
                  <Cell key={i} fill={entry.color} stroke="transparent" />
                ))}
              </Pie>
              <Tooltip formatter={(v, n) => [`${v}%`, n]} contentStyle={{ background: 'rgba(10,15,30,0.95)', border: '1px solid rgba(99,102,241,0.3)', borderRadius: 12, fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {CATEGORY_DIST_DATA.slice(0, 4).map((d, i) => (
              <div key={i} className="flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ background: d.color }} />
                  <span style={{ color: '#64748b' }}>{d.name}</span>
                </div>
                <span className="font-mono font-semibold" style={{ color: d.color }}>{d.value}%</span>
              </div>
            ))}
          </div>
        </GlowCard>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Sentiment Trend */}
        <GlowCard className="lg:col-span-2 p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-sm font-semibold text-white">Sentiment Analysis Trend</h3>
              <p className="text-[11px] mt-0.5" style={{ color: '#475569' }}>Customer emotion over time (%)</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={SENTIMENT_TREND} margin={{ top: 0, right: 5, bottom: 0, left: -20 }} barSize={14} barGap={2}>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="date" tick={{ fill: '#334155', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#334155', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="positive" name="Positive" fill="#10b981" radius={[3,3,0,0]} />
              <Bar dataKey="neutral"  name="Neutral"  fill="#6366f1" radius={[3,3,0,0]} />
              <Bar dataKey="negative" name="Negative" fill="#ef4444" radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </GlowCard>

        {/* Priority Dist */}
        <GlowCard className="p-5">
          <h3 className="text-sm font-semibold text-white mb-1">Priority Distribution</h3>
          <p className="text-[11px] mb-4" style={{ color: '#475569' }}>Current open tickets</p>
          <div className="space-y-3">
            {PRIORITY_DIST_DATA.map((p, i) => {
              const total = PRIORITY_DIST_DATA.reduce((a, b) => a + b.count, 0)
              const pct = Math.round((p.count / total) * 100)
              return (
                <div key={i}>
                  <div className="flex justify-between text-[12px] mb-1">
                    <span style={{ color: '#64748b' }}>{p.priority}</span>
                    <span className="font-mono font-semibold" style={{ color: p.color }}>{p.count}</span>
                  </div>
                  <div className="progress-bar">
                    <motion.div className="progress-fill" style={{ background: p.color }}
                      initial={{ width: 0 }} animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.8, delay: i * 0.1 }} />
                  </div>
                </div>
              )
            })}
          </div>
          <div className="divider" />
          <div className="space-y-2">
            {DEPARTMENT_WORKLOAD.slice(0, 3).map((d, i) => (
              <div key={i} className="flex items-center justify-between text-[11px]">
                <span style={{ color: '#475569' }}>{d.dept}</span>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-white">{d.open}</span>
                  <span style={{ color: '#334155' }}>open</span>
                </div>
              </div>
            ))}
          </div>
        </GlowCard>
      </div>

      {/* AI Insights + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* AI Insights */}
        <GlowCard className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <Brain size={16} style={{ color: '#8b5cf6' }} />
            <h3 className="text-sm font-semibold text-white">AI Insights Engine</h3>
            <span className="ml-auto px-2 py-0.5 rounded-full text-[10px] font-bold"
              style={{ background: 'rgba(139,92,246,0.15)', color: '#a78bfa', border: '1px solid rgba(139,92,246,0.3)' }}>
              Auto-generated
            </span>
          </div>
          <div className="space-y-2.5">
            {AI_INSIGHTS.map((ins, i) => {
              const c = INSIGHT_COLORS[ins.type] || INSIGHT_COLORS.info
              return (
                <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="flex gap-3 p-3 rounded-xl"
                  style={{ background: c.bg, border: `1px solid ${c.border}` }}>
                  <span className="text-lg shrink-0">{ins.icon}</span>
                  <div>
                    <p className="text-[12px] font-semibold mb-0.5" style={{ color: c.text }}>{ins.title}</p>
                    <p className="text-[11px] leading-snug" style={{ color: '#64748b' }}>{ins.desc}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </GlowCard>

        {/* Activity Feed */}
        <GlowCard className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <Zap size={16} style={{ color: '#6366f1' }} />
            <h3 className="text-sm font-semibold text-white">Live Activity Feed</h3>
            <span className="ml-auto flex items-center gap-1 text-[11px]" style={{ color: '#34d399' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-green-400" style={{ animation: 'pulse 1.5s infinite' }} />
              Live
            </span>
          </div>
          <ActivityFeed maxItems={10} />
        </GlowCard>
      </div>
    </div>
  )
}
