import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Zap, Send, RotateCcw, ChevronDown, ChevronUp, Info, CheckCircle, Ticket } from 'lucide-react'
import { classifyTicket, predictPriority, analyzeSentiment, PIPELINE_STEPS } from '../lib/nlp'
import { SAMPLE_TEXTS, CATEGORY_COLORS, PRIORITY_COLORS } from '../lib/data'

export default function Predictor() {
  const navigate = useNavigate()
  const [text, setText]         = useState('')
  const [running, setRunning]   = useState(false)
  const [step, setStep]         = useState(-1)
  const [result, setResult]     = useState(null)
  const [showDist, setShowDist] = useState(false)

  const analyze = async () => {
    if (!text.trim() || running) return
    setResult(null); setRunning(true); setShowDist(false)
    for (let i = 0; i < PIPELINE_STEPS.length; i++) {
      await new Promise(r => setTimeout(r, 150 + Math.random() * 50))
      setStep(i)
    }
    setResult({ cls: classifyTicket(text), pri: predictPriority(text), sent: analyzeSentiment(text) })
    setRunning(false); setStep(-1)
  }

  const reset = () => { setText(''); setResult(null); setRunning(false); setStep(-1) }

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Ticket Prediction</h1>
        <div className="breadcrumb">
          <span className="link" onClick={() => navigate('/dashboard')}>Home</span>
          <span className="sep">›</span>
          <span className="cur">Ticket Prediction</span>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card stat-card">
          <div className="icon-circle icon-circle-blue"><Ticket size={22} /></div>
          <div>
            <div className="stat-label">Tickets Analyzed</div>
            <div className="stat-value text-xl">1,247</div>
          </div>
        </div>
        <div className="card stat-card">
          <div className="icon-circle icon-circle-green"><CheckCircle size={22} /></div>
          <div>
            <div className="stat-label">Avg Confidence</div>
            <div className="stat-value text-xl">91.2%</div>
          </div>
        </div>
        <div className="card stat-card">
          <div className="icon-circle icon-circle-purple"><Zap size={22} /></div>
          <div>
            <div className="stat-label">Active Model</div>
            <div className="stat-value text-xl">Random Forest</div>
          </div>
        </div>
      </div>

      <div className="flex gap-2 flex-wrap">
        {SAMPLE_TEXTS.slice(0, 4).map((s, i) => (
          <button key={i} onClick={() => { setText(s); setResult(null) }}
            className="text-xs px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-gray-600 hover:border-indigo-400">
            Sample {i+1}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-5">
        <div className="space-y-4">
          <div className="card p-5">
            <h2 className="font-semibold text-gray-900 text-sm mb-3">Input Ticket Text</h2>
            <textarea value={text} onChange={e => setText(e.target.value)}
              placeholder="Paste ticket here..." className="input h-40 text-sm" />
            <div className="flex justify-end gap-2 mt-4">
              <button onClick={reset} className="btn-secondary px-3"><RotateCcw size={14} /></button>
              <button onClick={analyze} disabled={!text.trim() || running} className="btn-primary flex-1">
                {running ? 'Analyzing...' : 'Classify Ticket'}
              </button>
            </div>
          </div>

          <div className="card p-5">
            <h2 className="font-semibold text-gray-900 text-sm mb-4">Pipeline Status</h2>
            <div className="space-y-1">
              {PIPELINE_STEPS.map((s, i) => (
                <div key={i} className={`flex items-center gap-3 p-2 rounded-lg text-xs ${running && step === i ? 'bg-indigo-50 text-indigo-600 font-medium' : (result || (running && i < step)) ? 'text-green-600' : 'text-gray-400'}`}>
                  {(result || (running && i < step)) ? <CheckCircle size={14} /> : running && step === i ? <RotateCcw size={14} className="animate-spin" /> : <div className="w-1.5 h-1.5 rounded-full bg-gray-200 ml-1.5 mr-1" />}
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {result ? (
            <>
              <div className="card p-5">
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Prediction Result</div>
                <div className="flex items-center gap-3 mb-4">
                  <span className={`badge ${CATEGORY_COLORS[result.cls.category]?.badge || 'badge-blue'} text-sm px-3 py-1`}>{result.cls.category}</span>
                  <span className="text-xs text-gray-500">{Math.round(result.cls.confidence * 100)}% Confidence</span>
                </div>
                <div className="progress">
                  <div className="progress-fill" style={{ width: `${result.cls.confidence * 100}%`, background: '#4F46E5' }} />
                </div>
              </div>

              <div className="card p-5">
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Priority & Sentiment</div>
                <div className="flex items-center justify-between mb-4">
                  <span className={`badge ${PRIORITY_COLORS[result.pri.priority]?.badge || 'badge-gray'}`}>{result.pri.priority} Priority</span>
                  <span className="text-sm font-bold" style={{ color: result.sent.color }}>{result.sent.label}</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-3 rounded-lg text-center">
                    <div className="text-[10px] text-gray-400 uppercase mb-1">Urgency</div>
                    <div className="font-bold text-gray-700">{result.pri.urgencyScore}/10</div>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg text-center">
                    <div className="text-[10px] text-gray-400 uppercase mb-1">Frustration</div>
                    <div className="font-bold text-gray-700">{result.pri.frustrationScore}/10</div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="card h-full flex flex-col items-center justify-center p-10 text-center border-dashed">
              <Zap size={40} className="text-gray-200 mb-4" />
              <p className="text-sm text-gray-400">Enter a ticket to see prediction results</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
