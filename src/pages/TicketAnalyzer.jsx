import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Brain, Zap, Send, RotateCcw, Copy, ChevronDown, Sparkles,
  AlertTriangle, CheckCircle, MessageSquare, Target, Shield,
  TrendingUp, Clock, User, Lightbulb,
} from 'lucide-react'
import GlowCard from '../components/GlowCard'
import ConfidenceBar from '../components/ConfidenceBar'
import { preprocess, nlpPipelineSteps } from '../lib/nlpEngine'
import { classifyTicket, CATEGORY_COLORS, CATEGORY_ICONS } from '../lib/classifyTicket'
import { predictPriority, PRIORITY_COLORS } from '../lib/priorityEngine'
import { analyzeSentiment, EMOTION_EMOJIS, EMOTION_COLORS } from '../lib/sentimentEngine'
import { SAMPLE_TICKET_TEXTS, AUTO_REPLY_TEMPLATES } from '../lib/mockData'
import useAppStore from '../store/useAppStore'

const STEP_DURATION = 220

export default function TicketAnalyzer() {
  const [text, setText] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [currentStep, setCurrentStep] = useState(-1)
  const [result, setResult] = useState(null)
  const [showReply, setShowReply] = useState(false)
  const [copied, setCopied] = useState(false)
  const addAnalyzedTicket = useAppStore(s => s.addAnalyzedTicket)
  const timerRef = useRef(null)

  const runAnalysis = async () => {
    if (!text.trim() || isProcessing) return
    setResult(null)
    setIsProcessing(true)
    setCurrentStep(0)
    setShowReply(false)

    // Animate through NLP steps
    for (let i = 0; i < nlpPipelineSteps.length; i++) {
      await new Promise(r => setTimeout(r, STEP_DURATION + Math.random() * 80))
      setCurrentStep(i)
    }

    // Compute results
    const nlpResult    = preprocess(text)
    const classification = classifyTicket(text)
    const priority       = predictPriority(text)
    const sentiment      = analyzeSentiment(text)

    const finalResult = { nlpResult, classification, priority, sentiment, text, timestamp: new Date() }
    setResult(finalResult)
    addAnalyzedTicket({ ...finalResult, id: `TKT-${Date.now()}` })
    setIsProcessing(false)
    setCurrentStep(-1)
  }

  const loadSample = (sample) => {
    setText(sample)
    setResult(null)
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(AUTO_REPLY_TEMPLATES[result?.classification?.category] || '')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const resetAll = () => {
    setText('')
    setResult(null)
    setIsProcessing(false)
    setCurrentStep(-1)
    setShowReply(false)
  }

  const priorityStyle = result ? PRIORITY_COLORS[result.priority.priority] : null

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Brain size={22} style={{ color: '#8b5cf6' }} /> Ticket Analyzer
          </h2>
          <p className="text-sm mt-0.5" style={{ color: '#475569' }}>
            Paste any support ticket — AI will classify, prioritize, and analyze it instantly
          </p>
        </div>
        {result && (
          <button onClick={resetAll} className="btn-ghost flex items-center gap-2 text-sm">
            <RotateCcw size={14} /> New Ticket
          </button>
        )}
      </div>

      {/* Sample tickets */}
      <div className="flex flex-wrap gap-2">
        <span className="text-[11px] font-medium self-center" style={{ color: '#475569' }}>Try a sample:</span>
        {SAMPLE_TICKET_TEXTS.slice(0, 4).map((s, i) => (
          <button key={i} onClick={() => loadSample(s)}
            className="px-3 py-1.5 rounded-lg text-[11px] font-medium transition-all"
            style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)', color: '#a5b4fc' }}>
            Sample {i + 1}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Input Panel */}
        <div className="space-y-4">
          <GlowCard className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <MessageSquare size={15} style={{ color: '#6366f1' }} />
              <span className="text-sm font-semibold text-white">Ticket Content</span>
              <span className="ml-auto text-[11px]" style={{ color: '#334155' }}>
                {text.length} chars · {text.trim().split(/\s+/).filter(Boolean).length} words
              </span>
            </div>
            <textarea
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder="Paste your support ticket here...&#10;&#10;e.g. 'I have been charged twice for my subscription! This is unacceptable...'"
              className="input-dark resize-none"
              style={{ minHeight: 220, lineHeight: 1.7 }}
            />
            <div className="flex gap-3 mt-4">
              <button
                onClick={runAnalysis}
                disabled={!text.trim() || isProcessing}
                className="btn-primary flex items-center gap-2 flex-1 justify-center"
                style={{ opacity: (!text.trim() || isProcessing) ? 0.5 : 1 }}
              >
                {isProcessing ? (
                  <>
                    <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                    <span>Analyzing…</span>
                  </>
                ) : (
                  <>
                    <Zap size={15} />
                    <span>Analyze with AI</span>
                  </>
                )}
              </button>
              <button onClick={resetAll} className="btn-ghost px-4">
                <RotateCcw size={14} />
              </button>
            </div>
          </GlowCard>

          {/* NLP Pipeline Steps */}
          <GlowCard className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={14} style={{ color: '#f59e0b' }} />
              <span className="text-sm font-semibold text-white">NLP Pipeline</span>
              {isProcessing && (
                <span className="ml-auto text-[10px] font-medium px-2 py-0.5 rounded-full"
                  style={{ background: 'rgba(245,158,11,0.15)', color: '#fbbf24', border: '1px solid rgba(245,158,11,0.3)' }}>
                  Running…
                </span>
              )}
              {result && (
                <span className="ml-auto text-[10px] font-medium px-2 py-0.5 rounded-full"
                  style={{ background: 'rgba(16,185,129,0.15)', color: '#34d399', border: '1px solid rgba(16,185,129,0.3)' }}>
                  Complete ✓
                </span>
              )}
            </div>
            <div className="space-y-1.5">
              {nlpPipelineSteps.map((step, i) => {
                const done    = result || (isProcessing && i <= currentStep)
                const active  = isProcessing && i === currentStep
                return (
                  <motion.div key={i}
                    className="flex items-center gap-3 px-3 py-2 rounded-lg text-[12px] transition-all"
                    style={{
                      background: active ? 'rgba(99,102,241,0.15)' : done ? 'rgba(16,185,129,0.05)' : 'transparent',
                      border: active ? '1px solid rgba(99,102,241,0.3)' : '1px solid transparent',
                    }}>
                    <div className="w-4 h-4 rounded-full flex items-center justify-center shrink-0">
                      {done && !active ? (
                        <CheckCircle size={14} style={{ color: '#34d399' }} />
                      ) : active ? (
                        <div className="w-3 h-3 rounded-full border-2 border-indigo-400 border-t-transparent animate-spin" />
                      ) : (
                        <div className="w-2 h-2 rounded-full" style={{ background: '#1e293b' }} />
                      )}
                    </div>
                    <span style={{ color: active ? '#a5b4fc' : done ? '#64748b' : '#1e293b' }}>
                      {step}
                    </span>
                    {active && (
                      <span className="ml-auto text-[10px]" style={{ color: '#6366f1' }}>Processing</span>
                    )}
                  </motion.div>
                )
              })}
            </div>
          </GlowCard>

          {/* NLP Stats */}
          {result && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <GlowCard className="p-5">
                <h3 className="text-sm font-semibold text-white mb-3">Preprocessing Stats</h3>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'Raw Tokens',      val: result.nlpResult.tokenCount },
                    { label: 'After Filtering', val: result.nlpResult.filteredCount },
                    { label: 'Reduction',       val: `${Math.round((1 - result.nlpResult.filteredCount / (result.nlpResult.tokenCount||1)) * 100)}%` },
                  ].map((s, i) => (
                    <div key={i} className="text-center p-3 rounded-xl"
                      style={{ background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.15)' }}>
                      <div className="text-lg font-bold font-mono" style={{ color: '#818cf8' }}>{s.val}</div>
                      <div className="text-[10px]" style={{ color: '#334155' }}>{s.label}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-3 p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <p className="text-[10px] font-medium mb-1" style={{ color: '#334155' }}>Stemmed Tokens (sample)</p>
                  <p className="text-[11px] font-mono" style={{ color: '#475569' }}>
                    {result.nlpResult.stemmedTokens.slice(0, 12).join(', ')}{result.nlpResult.stemmedTokens.length > 12 ? '…' : ''}
                  </p>
                </div>
              </GlowCard>
            </motion.div>
          )}
        </div>

        {/* Results Panel */}
        <div className="space-y-4">
          {!result && !isProcessing && (
            <div className="flex flex-col items-center justify-center h-64 glass rounded-2xl"
              style={{ border: '2px dashed rgba(99,102,241,0.2)' }}>
              <Brain size={40} style={{ color: 'rgba(99,102,241,0.3)' }} />
              <p className="mt-3 text-sm" style={{ color: '#334155' }}>AI analysis results will appear here</p>
              <p className="text-[11px] mt-1" style={{ color: '#1e293b' }}>Paste a ticket and click Analyze</p>
            </div>
          )}

          {isProcessing && (
            <GlowCard className="p-8 flex flex-col items-center justify-center gap-4" style={{ minHeight: 200 }}>
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" />
                <div className="absolute inset-2 rounded-full border-2 border-violet-500 border-b-transparent animate-spin"
                  style={{ animationDirection: 'reverse', animationDuration: '0.7s' }} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Brain size={18} style={{ color: '#8b5cf6' }} />
                </div>
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold text-white">AI Processing…</p>
                <p className="text-[11px] mt-1" style={{ color: '#475569' }}>
                  {nlpPipelineSteps[currentStep] || 'Initializing pipeline'}
                </p>
              </div>
            </GlowCard>
          )}

          <AnimatePresence>
            {result && (
              <>
                {/* Classification Result */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
                  <GlowCard className="p-5" glowColor={`${CATEGORY_COLORS[result.classification.category]}30`}>
                    <div className="flex items-center gap-2 mb-4">
                      <Target size={15} style={{ color: '#6366f1' }} />
                      <span className="text-sm font-semibold text-white">Classification Result</span>
                      <span className="ml-auto text-[11px] px-2 py-0.5 rounded-full font-semibold"
                        style={{ background: 'rgba(99,102,241,0.15)', color: '#818cf8', border: '1px solid rgba(99,102,241,0.3)' }}>
                        {Math.round(result.classification.confidence * 100)}% confident
                      </span>
                    </div>
                    <div className="flex items-center gap-3 p-4 rounded-xl mb-4"
                      style={{ background: `${CATEGORY_COLORS[result.classification.category]}15`, border: `1px solid ${CATEGORY_COLORS[result.classification.category]}30` }}>
                      <span className="text-3xl">{CATEGORY_ICONS[result.classification.category]}</span>
                      <div>
                        <p className="text-base font-bold" style={{ color: CATEGORY_COLORS[result.classification.category] }}>
                          {result.classification.category}
                        </p>
                        <p className="text-[11px]" style={{ color: '#475569' }}>Primary classification</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-[11px] font-medium mb-2" style={{ color: '#334155' }}>Top category matches:</p>
                      {result.classification.distribution.map((d, i) => (
                        <ConfidenceBar key={i} label={d.category} value={d.confidence} color={d.color} delay={i * 0.08} />
                      ))}
                    </div>
                  </GlowCard>
                </motion.div>

                {/* Priority Result */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                  <GlowCard className="p-5" glowColor={priorityStyle?.glow}>
                    <div className="flex items-center gap-2 mb-4">
                      <AlertTriangle size={15} style={{ color: '#f59e0b' }} />
                      <span className="text-sm font-semibold text-white">Priority Prediction</span>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="px-3 py-1.5 rounded-xl text-sm font-bold"
                            style={{ background: priorityStyle?.bg, color: priorityStyle?.text, border: `1px solid ${priorityStyle?.border}` }}>
                            {result.priority.priority}
                          </span>
                          <span className="text-[11px]" style={{ color: '#475569' }}>
                            {result.priority.urgencyLevel} Urgency
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-[11px]">
                          {[
                            { label: 'Response Time', val: result.priority.estimatedResponseTime, icon: Clock },
                            { label: 'SLA Risk',       val: result.priority.slaRisk,               icon: AlertTriangle },
                          ].map((item, i) => (
                            <div key={i} className="p-2 rounded-lg" style={{ background: 'rgba(255,255,255,0.04)' }}>
                              <p style={{ color: '#334155' }}>{item.label}</p>
                              <p className="font-semibold text-white mt-0.5">{item.val}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-3xl font-black font-mono" style={{ color: priorityStyle?.text }}>
                          {Math.round(result.priority.confidence * 100)}%
                        </div>
                        <div className="text-[10px]" style={{ color: '#334155' }}>confidence</div>
                      </div>
                    </div>
                    {result.priority.detectedKeywords.urgent.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1">
                        {result.priority.detectedKeywords.urgent.slice(0, 5).map((kw, i) => (
                          <span key={i} className="px-2 py-0.5 rounded text-[10px] font-medium"
                            style={{ background: 'rgba(245,158,11,0.1)', color: '#fbbf24', border: '1px solid rgba(245,158,11,0.2)' }}>
                            {kw}
                          </span>
                        ))}
                      </div>
                    )}
                  </GlowCard>
                </motion.div>

                {/* Sentiment Result */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
                  <GlowCard className="p-5">
                    <div className="flex items-center gap-2 mb-4">
                      <TrendingUp size={15} style={{ color: '#10b981' }} />
                      <span className="text-sm font-semibold text-white">Sentiment & Emotion</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)' }}>
                        <p className="text-[10px] mb-1" style={{ color: '#334155' }}>Sentiment</p>
                        <p className="text-sm font-bold" style={{ color: result.sentiment.sentimentColor }}>
                          {result.sentiment.sentimentLabel}
                        </p>
                        <div className="mt-2 progress-bar">
                          <motion.div className="progress-fill"
                            style={{ background: result.sentiment.sentimentColor }}
                            initial={{ width: 0 }}
                            animate={{ width: `${result.sentiment.sentimentScore}%` }}
                            transition={{ duration: 0.8 }} />
                        </div>
                      </div>
                      <div className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)' }}>
                        <p className="text-[10px] mb-1" style={{ color: '#334155' }}>Dominant Emotion</p>
                        <p className="text-lg">{EMOTION_EMOJIS[result.sentiment.dominantEmotion]}</p>
                        <p className="text-sm font-bold capitalize" style={{ color: EMOTION_COLORS[result.sentiment.dominantEmotion] }}>
                          {result.sentiment.dominantEmotion}
                        </p>
                      </div>
                      <div className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)' }}>
                        <p className="text-[10px] mb-1" style={{ color: '#334155' }}>Frustration Index</p>
                        <p className="text-xl font-black font-mono" style={{ color: result.sentiment.frustrationLevel > 60 ? '#f87171' : '#94a3b8' }}>
                          {result.sentiment.frustrationLevel}<span className="text-xs">/100</span>
                        </p>
                      </div>
                      <div className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)' }}>
                        <p className="text-[10px] mb-1" style={{ color: '#334155' }}>Escalation Risk</p>
                        <p className="text-sm font-bold" style={{ color: result.sentiment.escalationRisk ? '#f87171' : '#34d399' }}>
                          {result.sentiment.escalationRisk ? '⚠️ High Risk' : '✅ Low Risk'}
                        </p>
                        <p className="text-[10px] mt-0.5" style={{ color: '#334155' }}>
                          {Math.round(result.sentiment.escalationProbability * 100)}% probability
                        </p>
                      </div>
                    </div>
                    <div className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)' }}>
                      <p className="text-[10px] font-medium mb-1" style={{ color: '#334155' }}>Primary Intent</p>
                      <p className="text-sm font-semibold capitalize text-white">{result.sentiment.primaryIntent}</p>
                    </div>
                  </GlowCard>
                </motion.div>

                {/* Auto-reply Recommendation */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                  <GlowCard className="p-5">
                    <button className="flex items-center gap-2 w-full" onClick={() => setShowReply(v => !v)}>
                      <Lightbulb size={15} style={{ color: '#fbbf24' }} />
                      <span className="text-sm font-semibold text-white">AI Auto-Reply Suggestion</span>
                      <ChevronDown size={14} className={`ml-auto transition-transform ${showReply ? 'rotate-180' : ''}`} style={{ color: '#475569' }} />
                    </button>
                    <AnimatePresence>
                      {showReply && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                          <div className="mt-4 p-4 rounded-xl text-[12px] leading-relaxed"
                            style={{ background: 'rgba(99,102,241,0.07)', border: '1px solid rgba(99,102,241,0.15)', color: '#94a3b8' }}>
                            {AUTO_REPLY_TEMPLATES[result.classification.category] || 'Thank you for contacting us. Our team will review your request and respond shortly.'}
                          </div>
                          <button onClick={handleCopy} className="mt-2 flex items-center gap-1.5 text-[11px] btn-ghost px-3 py-1.5">
                            <Copy size={12} />
                            {copied ? 'Copied!' : 'Copy to clipboard'}
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </GlowCard>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
