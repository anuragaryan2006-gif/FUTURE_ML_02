import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, CheckCircle, Database, AlertCircle, Eye, RefreshCw } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from 'recharts'
import GlowCard from '../components/GlowCard'
import useAppStore from '../store/useAppStore'

const MOCK_PREVIEW = [
  { id: 'TKT-001', text: 'I was charged twice this month...', category: 'Billing Issues', priority: 'High' },
  { id: 'TKT-002', text: 'Cannot login, getting 403 error...', category: 'Login & Authentication', priority: 'Critical' },
  { id: 'TKT-003', text: 'Would love dark mode added...', category: 'Feature Requests', priority: 'Low' },
  { id: 'TKT-004', text: 'Server is down, losing revenue!', category: 'Technical Problems', priority: 'Critical' },
  { id: 'TKT-005', text: 'Please help me cancel and get refund...', category: 'Refund Requests', priority: 'Medium' },
]

const MOCK_BALANCE = [
  { name: 'Technical', count: 892, color: '#60a5fa' },
  { name: 'Billing',   count: 743, color: '#fbbf24' },
  { name: 'Login',     count: 521, color: '#a78bfa' },
  { name: 'Refund',    count: 412, color: '#f87171' },
  { name: 'Account',   count: 387, color: '#34d399' },
  { name: 'Bug',       count: 298, color: '#e879f9' },
  { name: 'Feature',   count: 156, color: '#38bdf8' },
  { name: 'General',   count: 111, color: '#94a3b8' },
]

export default function DatasetUpload() {
  const [dragging, setDragging] = useState(false)
  const [file, setFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [uploaded, setUploaded] = useState(false)
  const { setDataset } = useAppStore()

  const processFile = (f) => {
    setFile(f)
    setUploading(true)
    setUploaded(false)
    setTimeout(() => {
      setUploading(false)
      setUploaded(true)
      setDataset({ name: f.name, rows: 3520, cols: ['id','text','category','priority','created_at'] })
    }, 2200)
  }

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    setDragging(false)
    const f = e.dataTransfer?.files?.[0] || e.target?.files?.[0]
    if (f) processFile(f)
  }, [])

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Database size={22} style={{ color: '#8b5cf6' }} /> Dataset Management
        </h2>
        <p className="text-sm mt-0.5" style={{ color: '#475569' }}>Upload and manage ticket datasets for AI model training</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-5">
          <GlowCard className="p-6">
            <div
              onDragOver={e => { e.preventDefault(); setDragging(true) }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              className="border-2 border-dashed rounded-2xl p-12 text-center transition-all cursor-pointer"
              style={{ borderColor: dragging ? '#6366f1' : 'rgba(255,255,255,0.1)', background: dragging ? 'rgba(99,102,241,0.07)' : 'transparent' }}
              onClick={() => document.getElementById('fileInput').click()}
            >
              <input id="fileInput" type="file" accept=".csv,.xlsx,.json" className="hidden" onChange={handleDrop} />
              <AnimatePresence mode="wait">
                {uploading ? (
                  <motion.div key="uploading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-3">
                    <div className="w-14 h-14 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" />
                    <p className="text-sm font-semibold text-white">Processing dataset…</p>
                    <p className="text-xs" style={{ color: '#475569' }}>Auto-detecting columns and cleaning data</p>
                  </motion.div>
                ) : uploaded ? (
                  <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center gap-3">
                    <CheckCircle size={44} style={{ color: '#10b981' }} />
                    <p className="text-sm font-semibold text-white">Dataset uploaded successfully!</p>
                    <p className="text-xs" style={{ color: '#475569' }}>{file?.name || 'dataset.csv'} · 3,520 rows · 5 columns detected</p>
                  </motion.div>
                ) : (
                  <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-3">
                    <Upload size={44} style={{ color: dragging ? '#6366f1' : '#334155' }} />
                    <div>
                      <p className="text-sm font-semibold text-white mb-1">Drop your dataset here</p>
                      <p className="text-xs" style={{ color: '#475569' }}>Supports CSV, Excel, JSON · Max 500MB</p>
                    </div>
                    <button className="btn-primary text-sm px-6 py-2 mt-2"><span>Browse Files</span></button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </GlowCard>

          {uploaded && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <GlowCard className="p-5">
                <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                  <Eye size={14} style={{ color: '#6366f1' }} /> Auto-Detected Columns
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-5">
                  {[
                    { col: 'id',         mapped: 'Ticket ID',   ok: true  },
                    { col: 'text',       mapped: 'Ticket Body', ok: true  },
                    { col: 'category',   mapped: 'Category',    ok: true  },
                    { col: 'priority',   mapped: 'Priority',    ok: true  },
                    { col: 'created_at', mapped: 'Timestamp',   ok: true  },
                    { col: 'agent_id',   mapped: '— Unknown',   ok: false },
                  ].map((c, i) => (
                    <div key={i} className="p-3 rounded-xl text-[11px]"
                      style={{ background: c.ok ? 'rgba(16,185,129,0.07)' : 'rgba(239,68,68,0.07)', border: `1px solid ${c.ok ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)'}` }}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-mono font-bold" style={{ color: c.ok ? '#34d399' : '#f87171' }}>{c.col}</span>
                        {c.ok ? <CheckCircle size={11} style={{ color: '#34d399' }} /> : <AlertCircle size={11} style={{ color: '#f87171' }} />}
                      </div>
                      <div style={{ color: '#475569' }}>→ {c.mapped}</div>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-white">Data Preview</span>
                  <span className="text-[11px]" style={{ color: '#334155' }}>3,520 rows</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-[11px]">
                    <thead>
                      <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                        {['ID','Text','Category','Priority'].map(h => (
                          <th key={h} className="text-left py-2 px-3 font-medium" style={{ color: '#334155' }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {MOCK_PREVIEW.map((row, i) => (
                        <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                          <td className="py-2 px-3 font-mono" style={{ color: '#475569' }}>{row.id}</td>
                          <td className="py-2 px-3 max-w-xs truncate" style={{ color: '#94a3b8' }}>{row.text}</td>
                          <td className="py-2 px-3" style={{ color: '#818cf8' }}>{row.category}</td>
                          <td className="py-2 px-3">
                            <span className={`badge badge-${row.priority.toLowerCase()}`}>{row.priority}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </GlowCard>
            </motion.div>
          )}
        </div>

        <div className="space-y-4">
          <GlowCard className="p-5">
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <RefreshCw size={14} style={{ color: '#6366f1' }} /> Data Cleaning Options
            </h3>
            <div className="space-y-3">
              {[
                ['Remove duplicate tickets', true],
                ['Fill missing text with placeholder', true],
                ['Auto-balance class distribution', false],
                ['Remove tickets with fewer than 5 words', true],
                ['Strip HTML tags from text', true],
                ['Normalize whitespace & encoding', true],
              ].map(([label, def], i) => (
                <label key={i} className="flex items-center justify-between cursor-pointer">
                  <span className="text-[12px]" style={{ color: '#64748b' }}>{label}</span>
                  <div className="w-9 h-5 rounded-full relative shrink-0"
                    style={{ background: def ? '#4f46e5' : 'rgba(255,255,255,0.1)' }}>
                    <div className="absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all"
                      style={{ left: def ? '17px' : '2px' }} />
                  </div>
                </label>
              ))}
            </div>
            {uploaded && (
              <button className="btn-primary w-full mt-4 text-sm flex justify-center items-center gap-2"><span>Apply Cleaning</span></button>
            )}
          </GlowCard>

          {uploaded && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <GlowCard className="p-5">
                <h3 className="text-sm font-semibold text-white mb-4">Class Distribution</h3>
                <ResponsiveContainer width="100%" height={180}>
                  <BarChart data={MOCK_BALANCE} layout="vertical" margin={{ left: 0, right: 5 }}>
                    <XAxis type="number" tick={{ fill: '#334155', fontSize: 9 }} axisLine={false} tickLine={false} />
                    <YAxis dataKey="name" type="category" tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} width={55} />
                    <Tooltip contentStyle={{ background: 'rgba(10,15,30,0.95)', border: '1px solid rgba(99,102,241,0.3)', borderRadius: 10, fontSize: 11 }} />
                    <Bar dataKey="count" radius={[0,4,4,0]}>
                      {MOCK_BALANCE.map((d, i) => <Cell key={i} fill={d.color} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </GlowCard>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
