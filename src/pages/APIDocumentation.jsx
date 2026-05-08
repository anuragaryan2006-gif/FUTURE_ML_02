import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Code2, Copy, ChevronDown, CheckCircle, Zap } from 'lucide-react'
import GlowCard from '../components/GlowCard'

const ENDPOINTS = [
  {
    method: 'POST', path: '/api/v1/classify',
    desc: 'Classify a support ticket using the active AI model.',
    tag: 'AI',
    body: `{\n  "text": "I was charged twice this month!",\n  "model": "random_forest",\n  "features": "tfidf"\n}`,
    response: `{\n  "ticket_id": "TKT-4821",\n  "category": "Billing Issues",\n  "confidence": 0.94,\n  "priority": "High",\n  "sentiment": "Negative",\n  "frustration_score": 72,\n  "escalation_risk": true,\n  "processing_time_ms": 48\n}`,
  },
  {
    method: 'POST', path: '/api/v1/analyze',
    desc: 'Full NLP analysis: classification + priority + sentiment + intent.',
    tag: 'AI',
    body: `{\n  "text": "Server is down, urgent help needed!"\n}`,
    response: `{\n  "classification": { "category": "Technical Problems", "confidence": 0.91 },\n  "priority": { "level": "Critical", "confidence": 0.96 },\n  "sentiment": { "label": "Highly Negative", "score": 15 },\n  "emotion": "anger",\n  "intent": "complaint",\n  "auto_reply": "Our team has been notified..."\n}`,
  },
  {
    method: 'GET', path: '/api/v1/tickets',
    desc: 'List all analyzed tickets with filters.',
    tag: 'Tickets',
    body: null,
    response: `{\n  "tickets": [...],\n  "total": 4821,\n  "page": 1,\n  "per_page": 20\n}`,
  },
  {
    method: 'GET', path: '/api/v1/analytics/summary',
    desc: 'Get aggregated analytics: category breakdown, priority distribution, sentiment trends.',
    tag: 'Analytics',
    body: null,
    response: `{\n  "total_tickets": 4821,\n  "categories": {...},\n  "priority_dist": {...},\n  "avg_response_time": "3.2h",\n  "ai_accuracy": 94.2\n}`,
  },
  {
    method: 'POST', path: '/api/v1/models/train',
    desc: 'Trigger model training on the uploaded dataset.',
    tag: 'Models',
    body: `{\n  "algorithm": "random_forest",\n  "features": "tfidf",\n  "dataset_id": "ds_q1_2025",\n  "epochs": 20\n}`,
    response: `{\n  "job_id": "train_abc123",\n  "status": "started",\n  "estimated_time": "45s"\n}`,
  },
  {
    method: 'GET', path: '/api/v1/models',
    desc: 'List all trained models with performance metrics.',
    tag: 'Models',
    body: null,
    response: `{\n  "models": [\n    { "name": "Random Forest", "accuracy": 94.2, "status": "active" },\n    { "name": "XGBoost", "accuracy": 93.7, "status": "trained" }\n  ]\n}`,
  },
  {
    method: 'POST', path: '/api/v1/dataset/upload',
    desc: 'Upload a CSV dataset for model training.',
    tag: 'Dataset',
    body: `FormData: { file: tickets.csv }`,
    response: `{\n  "dataset_id": "ds_abc123",\n  "rows": 3520,\n  "columns": ["id","text","category","priority"],\n  "status": "processed"\n}`,
  },
  {
    method: 'DELETE', path: '/api/v1/tickets/:id',
    desc: 'Delete a ticket by ID.',
    tag: 'Tickets',
    body: null,
    response: `{ "success": true, "deleted_id": "TKT-4821" }`,
  },
]

const METHOD_COLORS = {
  GET:    { bg: 'rgba(16,185,129,0.15)',  text: '#34d399', border: 'rgba(16,185,129,0.3)'  },
  POST:   { bg: 'rgba(99,102,241,0.15)',  text: '#818cf8', border: 'rgba(99,102,241,0.3)'  },
  PUT:    { bg: 'rgba(245,158,11,0.15)',  text: '#fbbf24', border: 'rgba(245,158,11,0.3)'  },
  DELETE: { bg: 'rgba(239,68,68,0.15)',   text: '#f87171', border: 'rgba(239,68,68,0.3)'   },
}

const TAG_COLORS = {
  AI:        '#8b5cf6',
  Tickets:   '#6366f1',
  Analytics: '#06b6d4',
  Models:    '#f59e0b',
  Dataset:   '#10b981',
}

const CODE_EXAMPLE = `// JavaScript — classify a ticket
const response = await fetch('https://api.supportmind.ai/v1/classify', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer sk-prod-••••••••3f8a',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    text: "I was charged twice this month!",
    model: "random_forest",
  }),
})
const result = await response.json()
console.log(result.category)   // "Billing Issues"
console.log(result.priority)   // "High"
console.log(result.confidence) // 0.94`

const PYTHON_EXAMPLE = `# Python — analyze a ticket
import requests

response = requests.post(
    "https://api.supportmind.ai/v1/analyze",
    headers={"Authorization": "Bearer sk-prod-••••••••3f8a"},
    json={"text": "Server is down, losing revenue!"}
)
data = response.json()
print(data["priority"]["level"])    # Critical
print(data["sentiment"]["label"])   # Highly Negative
print(data["escalation_risk"])      # True`

export default function APIDocumentation() {
  const [openEndpoint, setOpenEndpoint] = useState(0)
  const [activeTab, setActiveTab]       = useState('javascript')
  const [copied, setCopied]             = useState('')
  const [filterTag, setFilterTag]       = useState('All')

  const handleCopy = (text, key) => {
    navigator.clipboard.writeText(text)
    setCopied(key)
    setTimeout(() => setCopied(''), 2000)
  }

  const tags = ['All', ...new Set(ENDPOINTS.map(e => e.tag))]
  const filtered = filterTag === 'All' ? ENDPOINTS : ENDPOINTS.filter(e => e.tag === filterTag)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Code2 size={22} style={{ color: '#8b5cf6' }} /> API Documentation
        </h2>
        <p className="text-sm mt-0.5" style={{ color: '#475569' }}>
          REST API reference for SupportMind AI — integrate ticket intelligence into any app
        </p>
      </div>

      {/* Base URL */}
      <GlowCard className="p-4 flex items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-[12px] font-mono shrink-0"
          style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)', color: '#34d399' }}>
          BASE URL
        </div>
        <code className="text-sm font-mono" style={{ color: '#a5b4fc' }}>
          https://api.supportmind.ai/v1
        </code>
        <div className="ml-auto flex items-center gap-2 text-[12px]" style={{ color: '#475569' }}>
          <Zap size={12} style={{ color: '#f59e0b' }} /> Avg latency: 48ms
        </div>
      </GlowCard>

      {/* Auth */}
      <GlowCard className="p-5">
        <h3 className="text-sm font-semibold text-white mb-3">Authentication</h3>
        <p className="text-[12px] mb-3" style={{ color: '#64748b' }}>
          All API requests require a Bearer token in the Authorization header.
        </p>
        <div className="flex items-center gap-2 p-3 rounded-xl justify-between"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <code className="text-[12px] font-mono" style={{ color: '#94a3b8' }}>
            Authorization: Bearer sk-prod-••••••••••••3f8a
          </code>
          <button onClick={() => handleCopy('Authorization: Bearer YOUR_API_KEY', 'auth')}
            className="flex items-center gap-1.5 text-[11px] px-2 py-1 rounded-lg transition-all"
            style={{ background: 'rgba(99,102,241,0.15)', color: '#818cf8' }}>
            {copied === 'auth' ? <><CheckCircle size={11} /> Copied</> : <><Copy size={11} /> Copy</>}
          </button>
        </div>
      </GlowCard>

      {/* Code Examples */}
      <GlowCard className="p-5">
        <h3 className="text-sm font-semibold text-white mb-4">Quick Start</h3>
        <div className="flex gap-2 mb-4 p-1 rounded-xl w-fit" style={{ background: 'rgba(255,255,255,0.04)' }}>
          {[['javascript','JavaScript'],['python','Python']].map(([key, label]) => (
            <button key={key} onClick={() => setActiveTab(key)}
              className="px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all"
              style={{ background: activeTab === key ? 'rgba(99,102,241,0.25)' : 'transparent', color: activeTab === key ? '#a5b4fc' : '#475569' }}>
              {label}
            </button>
          ))}
        </div>
        <div className="relative">
          <pre className="p-4 rounded-xl text-[12px] font-mono leading-relaxed overflow-x-auto"
            style={{ background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.08)', color: '#94a3b8' }}>
            <code>{activeTab === 'javascript' ? CODE_EXAMPLE : PYTHON_EXAMPLE}</code>
          </pre>
          <button
            onClick={() => handleCopy(activeTab === 'javascript' ? CODE_EXAMPLE : PYTHON_EXAMPLE, 'code')}
            className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-lg text-[11px]"
            style={{ background: 'rgba(99,102,241,0.2)', color: '#818cf8', border: '1px solid rgba(99,102,241,0.3)' }}>
            {copied === 'code' ? <><CheckCircle size={11} /> Copied</> : <><Copy size={11} /> Copy</>}
          </button>
        </div>
      </GlowCard>

      {/* Filter by tag */}
      <div className="flex flex-wrap gap-2">
        {tags.map(tag => (
          <button key={tag} onClick={() => setFilterTag(tag)}
            className="px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all"
            style={{
              background: filterTag === tag ? (TAG_COLORS[tag] ? `${TAG_COLORS[tag]}25` : 'rgba(99,102,241,0.25)') : 'rgba(255,255,255,0.04)',
              color: filterTag === tag ? (TAG_COLORS[tag] || '#818cf8') : '#475569',
              border: `1px solid ${filterTag === tag ? (TAG_COLORS[tag] || '#6366f1') + '40' : 'rgba(255,255,255,0.08)'}`,
            }}>
            {tag}
          </button>
        ))}
      </div>

      {/* Endpoints */}
      <div className="space-y-3">
        {filtered.map((ep, i) => {
          const mc      = METHOD_COLORS[ep.method] || METHOD_COLORS.GET
          const isOpen  = openEndpoint === i
          return (
            <GlowCard key={i} className="overflow-hidden">
              <button
                onClick={() => setOpenEndpoint(isOpen ? -1 : i)}
                className="w-full flex items-center gap-3 p-4 text-left"
              >
                <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold font-mono shrink-0"
                  style={{ background: mc.bg, color: mc.text, border: `1px solid ${mc.border}` }}>
                  {ep.method}
                </span>
                <code className="text-sm font-mono text-white flex-1">{ep.path}</code>
                <span className="px-2 py-0.5 rounded text-[10px] font-semibold shrink-0"
                  style={{ background: `${TAG_COLORS[ep.tag] || '#6366f1'}18`, color: TAG_COLORS[ep.tag] || '#818cf8' }}>
                  {ep.tag}
                </span>
                <span className="text-[12px] hidden md:block mx-4 flex-1" style={{ color: '#475569' }}>{ep.desc}</span>
                <ChevronDown size={14} className={`shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} style={{ color: '#475569' }} />
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 space-y-3" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                      <p className="text-[12px] pt-3" style={{ color: '#64748b' }}>{ep.desc}</p>

                      {ep.body && (
                        <div>
                          <p className="text-[11px] font-semibold mb-1.5" style={{ color: '#475569' }}>Request Body</p>
                          <div className="relative">
                            <pre className="p-3 rounded-xl text-[11px] font-mono overflow-x-auto"
                              style={{ background: 'rgba(99,102,241,0.07)', border: '1px solid rgba(99,102,241,0.15)', color: '#a5b4fc' }}>
                              {ep.body}
                            </pre>
                            <button onClick={() => handleCopy(ep.body, `body-${i}`)}
                              className="absolute top-2 right-2 px-2 py-0.5 rounded text-[10px]"
                              style={{ background: 'rgba(99,102,241,0.2)', color: '#818cf8' }}>
                              {copied === `body-${i}` ? '✓' : <Copy size={10} />}
                            </button>
                          </div>
                        </div>
                      )}

                      <div>
                        <p className="text-[11px] font-semibold mb-1.5" style={{ color: '#475569' }}>Response</p>
                        <div className="relative">
                          <pre className="p-3 rounded-xl text-[11px] font-mono overflow-x-auto"
                            style={{ background: 'rgba(16,185,129,0.05)', border: '1px solid rgba(16,185,129,0.15)', color: '#86efac' }}>
                            {ep.response}
                          </pre>
                          <button onClick={() => handleCopy(ep.response, `resp-${i}`)}
                            className="absolute top-2 right-2 px-2 py-0.5 rounded text-[10px]"
                            style={{ background: 'rgba(16,185,129,0.15)', color: '#34d399' }}>
                            {copied === `resp-${i}` ? '✓' : <Copy size={10} />}
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </GlowCard>
          )
        })}
      </div>

      {/* Rate limits */}
      <GlowCard className="p-5">
        <h3 className="text-sm font-semibold text-white mb-4">Rate Limits</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { plan: 'Starter',    limit: '100 req/min',  color: '#94a3b8' },
            { plan: 'Pro',        limit: '1,000 req/min', color: '#6366f1' },
            { plan: 'Enterprise', limit: 'Unlimited',    color: '#10b981' },
          ].map((r, i) => (
            <div key={i} className="p-4 rounded-xl text-center"
              style={{ background: `${r.color}10`, border: `1px solid ${r.color}25` }}>
              <p className="text-sm font-bold" style={{ color: r.color }}>{r.plan}</p>
              <p className="text-lg font-black font-mono mt-1 text-white">{r.limit}</p>
            </div>
          ))}
        </div>
      </GlowCard>
    </div>
  )
}
