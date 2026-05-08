import { useState } from 'react'
import { motion } from 'framer-motion'
import { BarChart3, TrendingUp, Users, Clock, Download } from 'lucide-react'
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, Legend,
} from 'recharts'
import GlowCard from '../components/GlowCard'
import { TICKET_TREND_DATA, SENTIMENT_TREND, DEPARTMENT_WORKLOAD, CATEGORY_DIST_DATA } from '../lib/mockData'

const RANGES = ['7 days', '30 days', '90 days', 'All time']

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

const HEATMAP_DATA = Array.from({ length: 7 }, (_, day) =>
  Array.from({ length: 24 }, (_, hour) => ({
    day, hour,
    value: Math.floor(Math.random() * 40) + (hour >= 9 && hour <= 18 ? 20 : 0),
  }))
).flat()

const DAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
const HOURS = Array.from({ length: 24 }, (_, i) => i)

export default function Analytics() {
  const [range, setRange] = useState('7 days')

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <BarChart3 size={22} style={{ color: '#8b5cf6' }} /> Analytics
          </h2>
          <p className="text-sm mt-0.5" style={{ color: '#475569' }}>Deep ticket insights, trends, and team performance</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex rounded-xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
            {RANGES.map(r => (
              <button key={r} onClick={() => setRange(r)}
                className="px-3 py-1.5 text-[12px] font-medium transition-all"
                style={{
                  background: range === r ? 'rgba(99,102,241,0.3)' : 'transparent',
                  color: range === r ? '#a5b4fc' : '#475569',
                }}>
                {r}
              </button>
            ))}
          </div>
          <button className="btn-ghost flex items-center gap-2 text-sm px-3 py-2">
            <Download size={13} /> Export
          </button>
        </div>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Tickets This Week', val: '1,291', delta: '+12%', color: '#6366f1', icon: BarChart3 },
          { label: 'Avg Resolution',    val: '3.2h',  delta: '-18%', color: '#10b981', icon: Clock },
          { label: 'Top Category',      val: 'Technical', delta: '28%', color: '#60a5fa', icon: TrendingUp },
          { label: 'Active Agents',     val: '14',    delta: '+2',   color: '#f59e0b', icon: Users },
        ].map((k, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <GlowCard className="p-4" glowColor={`${k.color}25`}>
              <div className="flex items-center gap-2 mb-2">
                <k.icon size={14} style={{ color: k.color }} />
                <span className="text-[11px]" style={{ color: '#475569' }}>{k.label}</span>
              </div>
              <div className="text-2xl font-black font-mono" style={{ color: k.color }}>{k.val}</div>
              <div className="text-[11px] mt-1" style={{ color: '#334155' }}>{k.delta} vs last period</div>
            </GlowCard>
          </motion.div>
        ))}
      </div>

      {/* Volume + Sentiment */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <GlowCard className="p-5">
          <h3 className="text-sm font-semibold text-white mb-4">Daily Ticket Volume</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={TICKET_TREND_DATA} margin={{ left: -20, right: 5, top: 5, bottom: 0 }}>
              <defs>
                <linearGradient id="aGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="date" tick={{ fill: '#334155', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#334155', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="tickets" name="Total" stroke="#6366f1" fill="url(#aGrad)" strokeWidth={2} dot={false} />
              <Area type="monotone" dataKey="resolved" name="Resolved" stroke="#10b981" fill="none" strokeWidth={2} dot={false} strokeDasharray="4 2" />
            </AreaChart>
          </ResponsiveContainer>
        </GlowCard>

        <GlowCard className="p-5">
          <h3 className="text-sm font-semibold text-white mb-4">Sentiment Distribution Over Time</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={SENTIMENT_TREND} margin={{ left: -20, right: 5, top: 5, bottom: 0 }} barSize={12} barGap={2}>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="date" tick={{ fill: '#334155', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#334155', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11, color: '#475569' }} />
              <Bar dataKey="positive" name="Positive" fill="#10b981" radius={[3,3,0,0]} />
              <Bar dataKey="neutral"  name="Neutral"  fill="#6366f1" radius={[3,3,0,0]} />
              <Bar dataKey="negative" name="Negative" fill="#ef4444" radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </GlowCard>
      </div>

      {/* Department Workload */}
      <GlowCard className="p-5">
        <h3 className="text-sm font-semibold text-white mb-5 flex items-center gap-2">
          <Users size={15} style={{ color: '#6366f1' }} /> Department Workload
        </h3>
        <div className="space-y-3">
          {DEPARTMENT_WORKLOAD.map((d, i) => {
            const total = d.open + d.inProgress + d.resolved
            const openPct = (d.open / total * 100)
            const inPct   = (d.inProgress / total * 100)
            const resPct  = (d.resolved / total * 100)
            return (
              <div key={i}>
                <div className="flex items-center justify-between text-[12px] mb-1.5">
                  <span className="font-medium text-white w-24">{d.dept}</span>
                  <div className="flex gap-4 text-[11px]">
                    <span style={{ color: '#f87171' }}>{d.open} open</span>
                    <span style={{ color: '#fbbf24' }}>{d.inProgress} active</span>
                    <span style={{ color: '#34d399' }}>{d.resolved} done</span>
                  </div>
                </div>
                <div className="flex h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
                  <motion.div style={{ width: `${openPct}%`, background: '#ef4444' }} initial={{ width: 0 }} animate={{ width: `${openPct}%` }} transition={{ duration: 0.8, delay: i * 0.1 }} />
                  <motion.div style={{ width: `${inPct}%`, background: '#f59e0b' }} initial={{ width: 0 }} animate={{ width: `${inPct}%` }} transition={{ duration: 0.8, delay: i * 0.1 + 0.1 }} />
                  <motion.div style={{ width: `${resPct}%`, background: '#10b981' }} initial={{ width: 0 }} animate={{ width: `${resPct}%` }} transition={{ duration: 0.8, delay: i * 0.1 + 0.2 }} />
                </div>
              </div>
            )
          })}
        </div>
      </GlowCard>

      {/* Frustration Heatmap */}
      <GlowCard className="p-5">
        <h3 className="text-sm font-semibold text-white mb-1">Customer Frustration Heatmap</h3>
        <p className="text-[11px] mb-5" style={{ color: '#475569' }}>Ticket volume by day and hour — darker = more tickets</p>
        <div className="overflow-x-auto">
          <div style={{ minWidth: 620 }}>
            <div className="flex gap-1 mb-1">
              <div className="w-8" />
              {HOURS.filter((_, i) => i % 3 === 0).map(h => (
                <div key={h} className="flex-1 text-center text-[9px]" style={{ color: '#334155' }}>{h}h</div>
              ))}
            </div>
            {DAYS.map((day, di) => (
              <div key={di} className="flex gap-1 mb-1 items-center">
                <div className="w-8 text-[10px] text-right pr-2 shrink-0" style={{ color: '#475569' }}>{day}</div>
                {HOURS.map(hi => {
                  const cell = HEATMAP_DATA.find(d => d.day === di && d.hour === hi)
                  const intensity = Math.min(1, (cell?.value || 0) / 60)
                  return (
                    <div key={hi} title={`${day} ${hi}:00 — ${cell?.value || 0} tickets`}
                      className="flex-1 rounded-sm"
                      style={{ height: 18, background: `rgba(99,102,241,${0.05 + intensity * 0.75})` }} />
                  )
                })}
              </div>
            ))}
            <div className="flex items-center gap-3 mt-3 justify-end">
              <span className="text-[10px]" style={{ color: '#334155' }}>Low</span>
              {[0.1, 0.3, 0.5, 0.7, 0.9].map(v => (
                <div key={v} className="w-4 h-4 rounded-sm" style={{ background: `rgba(99,102,241,${v})` }} />
              ))}
              <span className="text-[10px]" style={{ color: '#334155' }}>High</span>
            </div>
          </div>
        </div>
      </GlowCard>
    </div>
  )
}
