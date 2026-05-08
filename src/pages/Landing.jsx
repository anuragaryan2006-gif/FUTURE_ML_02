import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Zap, Brain, BarChart3, Shield, ArrowRight, Check,
  Ticket, Users, TrendingUp, Star, ChevronRight, Activity,
} from 'lucide-react'

const FEATURES = [
  { icon: Brain,     color: '#6366f1', title: 'AI Classification',    desc: 'NLP-powered engine classifies tickets into 10+ categories with 94%+ accuracy using TF-IDF, N-grams, and ML ensembles.' },
  { icon: Zap,       color: '#f59e0b', title: 'Priority Prediction',  desc: 'Real-time priority scoring using sentiment intensity, urgency keywords, frustration index, and SLA breach prediction.' },
  { icon: BarChart3, color: '#10b981', title: 'Enterprise Analytics', desc: 'Interactive dashboards with ticket trends, heatmaps, department workload, AI confidence scores, and sentiment analysis.' },
  { icon: Shield,    color: '#ef4444', title: 'Security & Compliance', desc: 'Role-based access control, JWT auth, audit logs, encrypted storage, and enterprise-grade security posture.' },
  { icon: TrendingUp,color: '#8b5cf6', title: 'AI Insights Engine',   desc: 'Auto-generated insights like surge detection, frustration alerts, SLA risk warnings, and anomaly identification.' },
  { icon: Activity,  color: '#06b6d4', title: 'Real-Time Processing', desc: 'Live ticket classification, activity feeds, instant notifications, and auto-routing with async processing.' },
]

const STATS = [
  { value: '94.2%', label: 'AI Accuracy',         color: '#6366f1' },
  { value: '3.2h',  label: 'Avg Response Time',   color: '#10b981' },
  { value: '10x',   label: 'Faster Classification',color: '#f59e0b' },
  { value: '500K+', label: 'Tickets Processed',   color: '#8b5cf6' },
]

const PLANS = [
  {
    name: 'Starter', price: '$49', period: '/mo', color: '#6366f1',
    features: ['Up to 1,000 tickets/mo', 'Basic AI classification', '3 ML models', 'Email support', 'CSV export'],
  },
  {
    name: 'Pro', price: '$149', period: '/mo', color: '#8b5cf6', popular: true,
    features: ['Up to 20,000 tickets/mo', 'Advanced NLP pipeline', 'All 6 ML models', 'Sentiment analysis', 'API access', 'Priority support', 'Team dashboard'],
  },
  {
    name: 'Enterprise', price: 'Custom', period: '', color: '#06b6d4',
    features: ['Unlimited tickets', 'BERT/DistilBERT models', 'Custom model training', 'SSO & RBAC', 'SLA guarantees', 'Dedicated CSM', 'On-premise option'],
  },
]

const LOGOS = ['Zendesk', 'Freshworks', 'Salesforce', 'Intercom', 'ServiceNow', 'HubSpot']

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, delay, ease: [0.4, 0, 0.2, 1] } },
})

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen" style={{ background: '#030712', color: '#f8fafc' }}>
      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(ellipse, rgba(99,102,241,0.15) 0%, transparent 70%)' }} />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full blur-[100px]"
          style={{ background: 'rgba(139,92,246,0.07)' }} />
        <div className="absolute top-1/2 right-1/4 w-[350px] h-[350px] rounded-full blur-[100px]"
          style={{ background: 'rgba(6,182,212,0.05)' }} />
      </div>

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 md:px-16 py-5"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', backdropFilter: 'blur(20px)' }}>
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', boxShadow: '0 0 20px rgba(99,102,241,0.5)' }}>
            <Zap size={18} className="text-white" />
          </div>
          <span className="text-lg font-bold text-white">SupportMind</span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold"
            style={{ background: 'rgba(99,102,241,0.2)', color: '#818cf8', border: '1px solid rgba(99,102,241,0.3)' }}>
            AI
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm" style={{ color: '#64748b' }}>
          {['Features', 'Analytics', 'Pricing', 'Docs'].map(item => (
            <a key={item} href="#" className="hover:text-white transition-colors">{item}</a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-ghost text-sm px-4 py-2" onClick={() => navigate('/dashboard')}>Sign in</button>
          <button className="btn-primary text-sm px-4 py-2" onClick={() => navigate('/dashboard')}>
            <span>Get Started</span>
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 text-center px-6 pt-24 pb-20">
        <motion.div {...fadeUp(0)} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8 text-sm"
          style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.25)', color: '#a5b4fc' }}>
          <span className="w-1.5 h-1.5 rounded-full bg-green-400" style={{ animation: 'pulse 1.5s infinite' }} />
          AI-Powered Support Intelligence — Now with GPT-4 integration
          <ChevronRight size={14} />
        </motion.div>

        <motion.h1 {...fadeUp(0.1)} className="text-5xl md:text-7xl font-black mb-6 leading-tight tracking-tight">
          <span className="text-white">Turn Support Chaos</span>
          <br />
          <span className="gradient-text">Into AI Intelligence</span>
        </motion.h1>

        <motion.p {...fadeUp(0.2)} className="text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ color: '#64748b' }}>
          SupportMind uses advanced NLP and machine learning to automatically classify, prioritize, and route
          support tickets — reducing response time by <strong style={{ color: '#a5b4fc' }}>10x</strong> and
          cutting backlog by <strong style={{ color: '#a5b4fc' }}>85%</strong>.
        </motion.p>

        <motion.div {...fadeUp(0.3)} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button className="btn-primary px-8 py-3.5 text-base flex items-center gap-2"
            onClick={() => navigate('/dashboard')}>
            <span>Launch AI Dashboard</span>
            <ArrowRight size={16} />
          </button>
          <button className="btn-ghost px-8 py-3.5 text-base flex items-center gap-2"
            onClick={() => navigate('/analyzer')}>
            <Brain size={16} />
            Try Ticket Analyzer
          </button>
        </motion.div>

        {/* Hero dashboard preview */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
          className="relative max-w-5xl mx-auto rounded-2xl overflow-hidden"
          style={{ border: '1px solid rgba(99,102,241,0.2)', boxShadow: '0 0 80px rgba(99,102,241,0.2), 0 40px 80px rgba(0,0,0,0.5)' }}
        >
          {/* Fake dashboard preview */}
          <div className="p-6" style={{ background: 'rgba(10,15,30,0.98)' }}>
            {/* Fake navbar */}
            <div className="flex items-center gap-3 mb-6 pb-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500 opacity-60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500 opacity-60" />
                <div className="w-3 h-3 rounded-full bg-green-500 opacity-60" />
              </div>
              <div className="flex-1 h-5 rounded-full mx-4 skeleton" />
            </div>
            {/* Fake stat cards */}
            <div className="grid grid-cols-4 gap-3 mb-5">
              {[
                { label: 'Total Tickets', val: '4,821', color: '#6366f1' },
                { label: 'Critical',      val: '28',    color: '#ef4444' },
                { label: 'AI Accuracy',   val: '94.2%', color: '#10b981' },
                { label: 'Resolved Today',val: '156',   color: '#f59e0b' },
              ].map((s, i) => (
                <div key={i} className="glass rounded-xl p-3">
                  <div className="text-xl font-bold font-mono mb-0.5" style={{ color: s.color }}>{s.val}</div>
                  <div className="text-[10px]" style={{ color: '#475569' }}>{s.label}</div>
                </div>
              ))}
            </div>
            {/* Fake chart area */}
            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2 glass rounded-xl p-4 h-32 flex items-end gap-1">
                {[40, 65, 48, 72, 88, 61, 95, 74, 83, 67, 91, 78].map((h, i) => (
                  <div key={i} className="flex-1 rounded-sm"
                    style={{ height: `${h}%`, background: `linear-gradient(180deg, #6366f1, #8b5cf6)`, opacity: 0.7 + i * 0.02 }} />
                ))}
              </div>
              <div className="glass rounded-xl p-4 h-32 flex items-center justify-center">
                <div className="relative w-20 h-20">
                  <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                    <circle cx="18" cy="18" r="15.9155" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
                    <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#6366f1" strokeWidth="3"
                      strokeDasharray="75 25" strokeLinecap="round" />
                    <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#f59e0b" strokeWidth="3"
                      strokeDasharray="15 85" strokeDashoffset="-75" strokeLinecap="round" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-[11px] font-bold" style={{ color: '#6366f1' }}>94%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Gradient overlay at bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
            style={{ background: 'linear-gradient(to top, #030712, transparent)' }} />
        </motion.div>
      </section>

      {/* Logos */}
      <motion.section {...fadeUp(0.5)} className="relative z-10 py-12 px-6"
        style={{ borderTop: '1px solid rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
        <p className="text-center text-sm mb-8" style={{ color: '#334155' }}>
          TRUSTED BY TEAMS AT WORLD-CLASS COMPANIES
        </p>
        <div className="flex flex-wrap items-center justify-center gap-10">
          {LOGOS.map(logo => (
            <span key={logo} className="text-base font-semibold tracking-wide" style={{ color: '#1e293b' }}>{logo}</span>
          ))}
        </div>
      </motion.section>

      {/* Stats */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((s, i) => (
            <motion.div key={i} {...fadeUp(i * 0.1)} className="text-center glass rounded-2xl p-6">
              <div className="text-3xl font-black mb-1" style={{ color: s.color }}>{s.value}</div>
              <div className="text-sm" style={{ color: '#475569' }}>{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeUp(0)} className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">
              <span className="text-white">Enterprise AI Features</span>
            </h2>
            <p className="text-lg max-w-xl mx-auto" style={{ color: '#475569' }}>
              Every tool your support team needs to work at machine speed
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => (
              <motion.div key={i} {...fadeUp(i * 0.08)} whileHover={{ y: -4 }}
                className="glass rounded-2xl p-6 relative overflow-hidden group">
                <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full blur-2xl pointer-events-none transition-opacity"
                  style={{ background: f.color, opacity: 0.08 }} />
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: `${f.color}18`, border: `1px solid ${f.color}30` }}>
                  <f.icon size={20} style={{ color: f.color }} />
                </div>
                <h3 className="text-base font-bold text-white mb-2">{f.title}</h3>
                <p className="text-[13px] leading-relaxed" style={{ color: '#475569' }}>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="relative z-10 py-20 px-6" id="pricing">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp(0)} className="text-center mb-16">
            <h2 className="text-4xl font-black text-white mb-4">Simple, Transparent Pricing</h2>
            <p className="text-lg" style={{ color: '#475569' }}>Start free, scale as you grow</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLANS.map((plan, i) => (
              <motion.div key={i} {...fadeUp(i * 0.1)}
                className="glass rounded-2xl p-6 relative overflow-hidden flex flex-col"
                style={plan.popular ? { border: `1px solid ${plan.color}40`, boxShadow: `0 0 40px ${plan.color}20` } : {}}>
                {plan.popular && (
                  <div className="absolute top-4 right-4 px-2 py-0.5 rounded-full text-[10px] font-bold"
                    style={{ background: `${plan.color}20`, color: plan.color, border: `1px solid ${plan.color}40` }}>
                    POPULAR
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-white mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black" style={{ color: plan.color }}>{plan.price}</span>
                    <span className="text-sm" style={{ color: '#475569' }}>{plan.period}</span>
                  </div>
                </div>
                <ul className="space-y-3 flex-1 mb-6">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm" style={{ color: '#94a3b8' }}>
                      <Check size={14} style={{ color: plan.color, flexShrink: 0 }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <button className="w-full py-2.5 rounded-xl font-semibold text-sm transition-all"
                  style={{
                    background: plan.popular ? `linear-gradient(135deg, ${plan.color}, #8b5cf6)` : `${plan.color}18`,
                    color: plan.popular ? 'white' : plan.color,
                    border: `1px solid ${plan.color}40`,
                  }}
                  onClick={() => navigate('/dashboard')}>
                  Get Started
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 py-24 px-6 text-center">
        <motion.div {...fadeUp(0)} className="max-w-3xl mx-auto glass rounded-3xl p-12 relative overflow-hidden"
          style={{ border: '1px solid rgba(99,102,241,0.3)', boxShadow: '0 0 80px rgba(99,102,241,0.15)' }}>
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(99,102,241,0.15), transparent 70%)' }} />
          <h2 className="text-4xl font-black text-white mb-4 relative">Ready to Automate Support?</h2>
          <p className="text-lg mb-8 relative" style={{ color: '#64748b' }}>
            Join 500+ enterprise teams using SupportMind to deliver faster, smarter support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative">
            <button className="btn-primary px-10 py-3.5 text-base flex items-center gap-2 justify-center"
              onClick={() => navigate('/dashboard')}>
              <span>Start Free Trial</span>
              <ArrowRight size={16} />
            </button>
            <button className="btn-ghost px-10 py-3.5 text-base" onClick={() => navigate('/analyzer')}>
              Live Demo →
            </button>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-8 px-6 text-center" style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="flex items-center justify-center gap-2 mb-3">
          <div className="w-6 h-6 rounded-lg flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)' }}>
            <Zap size={12} className="text-white" />
          </div>
          <span className="text-sm font-bold text-white">SupportMind</span>
        </div>
        <p className="text-[12px]" style={{ color: '#1e293b' }}>
          © 2025 SupportMind AI. Built with React + Vite + Framer Motion. Enterprise-grade AI support intelligence.
        </p>
      </footer>
    </div>
  )
}
