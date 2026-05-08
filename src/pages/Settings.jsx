import { useState } from 'react'
import { motion } from 'framer-motion'
import { Settings, Bell, Shield, Brain, Palette, Key, Globe, Save } from 'lucide-react'
import GlowCard from '../components/GlowCard'

const SECTIONS = ['General', 'AI & Models', 'Notifications', 'Security', 'Integrations', 'API Keys']

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState('General')
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Settings size={22} style={{ color: '#8b5cf6' }} /> Settings
        </h2>
        <p className="text-sm mt-0.5" style={{ color: '#475569' }}>Platform configuration and preferences</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Sidebar */}
        <GlowCard className="p-3 h-fit">
          {SECTIONS.map(s => (
            <button key={s} onClick={() => setActiveSection(s)}
              className={`nav-item w-full text-left ${activeSection === s ? 'active' : ''}`}>
              {s === 'General' && <Globe size={15} />}
              {s === 'AI & Models' && <Brain size={15} />}
              {s === 'Notifications' && <Bell size={15} />}
              {s === 'Security' && <Shield size={15} />}
              {s === 'Integrations' && <Palette size={15} />}
              {s === 'API Keys' && <Key size={15} />}
              {s}
            </button>
          ))}
        </GlowCard>

        {/* Content */}
        <div className="xl:col-span-3 space-y-4">
          {activeSection === 'General' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <GlowCard className="p-5">
                <h3 className="text-sm font-semibold text-white mb-4">Organization Settings</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Organization Name',  val: 'Acme Corp',             type: 'text' },
                    { label: 'Admin Email',         val: 'admin@acmecorp.com',    type: 'email' },
                    { label: 'Timezone',            val: 'UTC+5:30 (IST)',        type: 'text' },
                    { label: 'Default Language',    val: 'English (US)',          type: 'text' },
                  ].map((f, i) => (
                    <div key={i}>
                      <label className="text-[11px] font-medium block mb-1.5" style={{ color: '#475569' }}>{f.label}</label>
                      <input defaultValue={f.val} type={f.type} className="input-dark text-sm" />
                    </div>
                  ))}
                </div>
              </GlowCard>

              <GlowCard className="p-5">
                <h3 className="text-sm font-semibold text-white mb-4">SLA Configuration</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Critical Response SLA', val: '1 hour' },
                    { label: 'High Priority SLA',     val: '4 hours' },
                    { label: 'Medium Priority SLA',   val: '24 hours' },
                    { label: 'Low Priority SLA',      val: '72 hours' },
                  ].map((f, i) => (
                    <div key={i}>
                      <label className="text-[11px] font-medium block mb-1.5" style={{ color: '#475569' }}>{f.label}</label>
                      <input defaultValue={f.val} className="input-dark text-sm" />
                    </div>
                  ))}
                </div>
              </GlowCard>
            </motion.div>
          )}

          {activeSection === 'AI & Models' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <GlowCard className="p-5">
                <h3 className="text-sm font-semibold text-white mb-4">Active AI Model</h3>
                <div className="space-y-3">
                  {['Random Forest (Active)', 'XGBoost', 'LightGBM', 'DistilBERT (Premium)'].map((m, i) => (
                    <label key={i} className="flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all"
                      style={{ background: i === 0 ? 'rgba(99,102,241,0.1)' : 'rgba(255,255,255,0.03)', border: `1px solid ${i === 0 ? 'rgba(99,102,241,0.3)' : 'rgba(255,255,255,0.06)'}` }}>
                      <input type="radio" name="model" defaultChecked={i === 0} />
                      <span className="text-sm" style={{ color: i === 0 ? '#a5b4fc' : '#64748b' }}>{m}</span>
                      {i === 0 && <span className="ml-auto badge" style={{ background: 'rgba(16,185,129,0.15)', color: '#34d399', border: '1px solid rgba(16,185,129,0.3)' }}>Active</span>}
                    </label>
                  ))}
                </div>
              </GlowCard>
              <GlowCard className="p-5">
                <h3 className="text-sm font-semibold text-white mb-4">AI Features</h3>
                <div className="space-y-3">
                  {[
                    ['Auto-classify incoming tickets', true],
                    ['Auto-prioritize based on sentiment', true],
                    ['Escalation prediction', true],
                    ['Spam & toxic language filtering', true],
                    ['Duplicate ticket detection', false],
                    ['AI auto-reply suggestions', true],
                  ].map(([label, val], i) => (
                    <div key={i} className="flex items-center justify-between py-1">
                      <span className="text-sm" style={{ color: '#94a3b8' }}>{label}</span>
                      <div className="w-9 h-5 rounded-full relative cursor-pointer"
                        style={{ background: val ? '#4f46e5' : 'rgba(255,255,255,0.1)' }}>
                        <div className="absolute top-0.5 w-4 h-4 rounded-full bg-white"
                          style={{ left: val ? '17px' : '2px', transition: 'left 0.2s' }} />
                      </div>
                    </div>
                  ))}
                </div>
              </GlowCard>
            </motion.div>
          )}

          {activeSection === 'Notifications' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <GlowCard className="p-5">
                <h3 className="text-sm font-semibold text-white mb-4">Notification Channels</h3>
                <div className="space-y-4">
                  {[
                    { ch: 'Email Alerts',      desc: 'Critical ticket notifications',          on: true  },
                    { ch: 'Slack Integration', desc: 'Real-time ticket updates to Slack',      on: true  },
                    { ch: 'WhatsApp Alerts',   desc: 'Urgent escalation via WhatsApp',         on: false },
                    { ch: 'SMS Notifications', desc: 'Critical SLA breach alerts via SMS',     on: false },
                    { ch: 'Browser Push',      desc: 'In-browser real-time notifications',     on: true  },
                    { ch: 'Weekly Reports',    desc: 'Automated weekly summary email',         on: true  },
                  ].map((n, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl"
                      style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                      <div>
                        <p className="text-sm font-medium text-white">{n.ch}</p>
                        <p className="text-[11px]" style={{ color: '#475569' }}>{n.desc}</p>
                      </div>
                      <div className="w-9 h-5 rounded-full relative cursor-pointer shrink-0"
                        style={{ background: n.on ? '#4f46e5' : 'rgba(255,255,255,0.1)' }}>
                        <div className="absolute top-0.5 w-4 h-4 rounded-full bg-white"
                          style={{ left: n.on ? '17px' : '2px' }} />
                      </div>
                    </div>
                  ))}
                </div>
              </GlowCard>
            </motion.div>
          )}

          {activeSection === 'Security' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <GlowCard className="p-5">
                <h3 className="text-sm font-semibold text-white mb-4">Authentication</h3>
                <div className="space-y-3">
                  {[
                    ['Two-Factor Authentication (2FA)', true],
                    ['SSO via SAML 2.0', false],
                    ['JWT Session Expiry (24h)', true],
                    ['IP Allowlisting', false],
                    ['Audit Log Retention (90 days)', true],
                  ].map(([label, val], i) => (
                    <div key={i} className="flex items-center justify-between py-1">
                      <span className="text-sm" style={{ color: '#94a3b8' }}>{label}</span>
                      <div className="w-9 h-5 rounded-full relative cursor-pointer"
                        style={{ background: val ? '#4f46e5' : 'rgba(255,255,255,0.1)' }}>
                        <div className="absolute top-0.5 w-4 h-4 rounded-full bg-white"
                          style={{ left: val ? '17px' : '2px' }} />
                      </div>
                    </div>
                  ))}
                </div>
              </GlowCard>
            </motion.div>
          )}

          {(activeSection === 'Integrations' || activeSection === 'API Keys') && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <GlowCard className="p-5">
                <h3 className="text-sm font-semibold text-white mb-4">{activeSection}</h3>
                <div className="space-y-3">
                  {activeSection === 'API Keys' ? (
                    [['Production Key','sk-prod-••••••••••••••••3f8a'], ['Sandbox Key','sk-test-••••••••••••••••9b2c']].map(([name, key], i) => (
                      <div key={i} className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                        <p className="text-[11px] mb-1" style={{ color: '#475569' }}>{name}</p>
                        <p className="text-sm font-mono text-white">{key}</p>
                      </div>
                    ))
                  ) : (
                    ['Zendesk', 'Slack', 'Salesforce', 'HubSpot', 'Intercom', 'Jira'].map((int, i) => (
                      <div key={i} className="flex items-center justify-between p-3 rounded-xl"
                        style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                        <span className="text-sm font-medium text-white">{int}</span>
                        <button className="text-[11px] px-3 py-1 rounded-lg"
                          style={{ background: 'rgba(99,102,241,0.15)', color: '#818cf8', border: '1px solid rgba(99,102,241,0.3)' }}>
                          Connect
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </GlowCard>
            </motion.div>
          )}

          <div className="flex justify-end">
            <button onClick={handleSave} className="btn-primary flex items-center gap-2 text-sm px-6">
              <Save size={14} />
              <span>{saved ? 'Saved ✓' : 'Save Changes'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
