import { useNavigate } from 'react-router-dom'
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import { Ticket, CheckCircle, Clock, AlertTriangle, TrendingUp, Search, Info } from 'lucide-react'
import {
  DASHBOARD_KPI, SAMPLE_TICKETS, TICKET_TREND,
  CATEGORY_STATS, PRIORITY_STATS, CATEGORY_COLORS, PRIORITY_COLORS, STATUS_COLORS,
} from '../lib/data'
import { useState } from 'react'

const Tip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="card p-3 text-xs shadow-lg">
      <p className="font-semibold text-gray-700 mb-1">{label}</p>
      {payload.map((p, i) => <p key={i} style={{ color: p.color }}>{p.name}: <strong>{p.value}</strong></p>)}
    </div>
  )
}

export default function Dashboard() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [catFilter, setCatFilter] = useState('All')

  const cats = ['All', ...new Set(SAMPLE_TICKETS.map(t => t.category))]
  const filtered = SAMPLE_TICKETS.filter(t =>
    (catFilter === 'All' || t.category === catFilter) &&
    (t.subject.toLowerCase().includes(search.toLowerCase()) || t.id.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Dashboard</h1>
        <div className="breadcrumb">
          <span className="link" onClick={() => navigate('/dashboard')}>Home</span>
          <span className="sep">›</span>
          <span className="cur">Dashboard</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {[
          { label: 'Total Tickets',   value: DASHBOARD_KPI.totalTickets,         icon: Ticket,        cls: 'icon-circle-blue'   },
          { label: 'Open Tickets',    value: DASHBOARD_KPI.openTickets,           icon: AlertTriangle, cls: 'icon-circle-orange'  },
          { label: 'Resolved Today',  value: DASHBOARD_KPI.resolvedToday,         icon: CheckCircle,   cls: 'icon-circle-green'  },
          { label: 'Avg Resolution',  value: DASHBOARD_KPI.avgResolutionTime,     icon: Clock,         cls: 'icon-circle-purple' },
          { label: 'AI Accuracy',     value: `${DASHBOARD_KPI.modelAccuracy}%`,   icon: TrendingUp,    cls: 'icon-circle-blue'   },
          { label: 'High Priority',   value: DASHBOARD_KPI.highPriorityOpen,      icon: AlertTriangle, cls: 'icon-circle-red'    },
        ].map((k, i) => (
          <div key={i} className="card p-4 flex flex-col gap-2">
            <div className={`icon-circle ${k.cls}`} style={{ width: 40, height: 40 }}>
              <k.icon size={18} />
            </div>
            <div>
              <div className="text-xl font-bold text-gray-900">{k.value}</div>
              <div className="text-xs text-gray-500 mt-0.5">{k.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card p-5 col-span-2">
          <h2 className="font-semibold text-gray-900 text-sm mb-1">Ticket Volume Trend</h2>
          <p className="text-xs text-gray-400 mb-4">Last 8 days — total vs resolved</p>
          <ResponsiveContainer width="100%" height={190}>
            <AreaChart data={TICKET_TREND} margin={{ left: -20, right: 5, top: 5, bottom: 0 }}>
              <defs>
                <linearGradient id="gTotal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="gResolved" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22C55E" stopOpacity={0.12}/>
                  <stop offset="95%" stopColor="#22C55E" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#F3F4F6" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
              <Tooltip content={<Tip />} />
              <Legend wrapperStyle={{ fontSize: 12, color: '#6B7280', paddingTop: '10px' }} />
              <Area type="monotone" dataKey="total"    name="Total"    stroke="#4F46E5" fill="url(#gTotal)"    strokeWidth={2} dot={false} />
              <Area type="monotone" dataKey="resolved" name="Resolved" stroke="#22C55E" fill="url(#gResolved)" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <h2 className="font-semibold text-gray-900 text-sm mb-1">Priority Distribution</h2>
          <p className="text-xs text-gray-400 mb-4">All open tickets</p>
          <ResponsiveContainer width="100%" height={150}>
            <PieChart>
              <Pie data={PRIORITY_STATS} cx="50%" cy="50%" innerRadius={42} outerRadius={60} dataKey="count" paddingAngle={4}>
                {PRIORITY_STATS.map((d, i) => <Cell key={i} fill={d.color} stroke="transparent" />)}
              </Pie>
              <Tooltip formatter={v => [`${v} tickets`]} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {PRIORITY_STATS.map((p, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
                  <span className="text-gray-500">{p.name}</span>
                </div>
                <span className="font-semibold text-gray-800">{p.pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex flex-wrap items-center gap-3">
          <h2 className="font-semibold text-gray-900 text-sm flex-1">Recent Tickets</h2>
          <div className="relative">
            <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search..." className="input pl-8 py-1.5 text-xs w-40" />
          </div>
          <select value={catFilter} onChange={e => setCatFilter(e.target.value)} className="input text-xs py-1.5 w-auto">
            {cats.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="table-base">
            <thead>
              <tr>
                <th>Ticket ID</th><th>Subject</th><th>Category</th><th>Priority</th><th>Confidence</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((t, i) => (
                <tr key={i}>
                  <td className="font-mono text-xs text-gray-400">{t.id}</td>
                  <td className="text-sm font-medium text-gray-800 truncate max-w-xs">{t.subject}</td>
                  <td><span className={`badge ${CATEGORY_COLORS[t.category]?.badge || 'badge-gray'}`}>{t.category}</span></td>
                  <td><span className={`badge ${PRIORITY_COLORS[t.priority]?.badge || 'badge-gray'}`}>{t.priority}</span></td>
                  <td>{Math.round(t.confidence * 100)}%</td>
                  <td><span className={`badge ${STATUS_COLORS[t.status] || 'badge-gray'}`}>{t.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
