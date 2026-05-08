import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Brain, Play, Square, ChevronDown, Award, TrendingUp, Zap,
  BarChart2, CheckCircle, Download, RefreshCw, Settings2,
} from 'lucide-react'
import {
  LineChart, Line, ResponsiveContainer, XAxis, YAxis, CartesianGrid,
  Tooltip, RadarChart, PolarGrid, PolarAngleAxis, Radar,
} from 'recharts'
import GlowCard from '../components/GlowCard'
import ConfidenceBar from '../components/ConfidenceBar'
import { ML_MODELS } from '../lib/mockData'
import useAppStore from '../store/useAppStore'

const ALGORITHMS = ['Random Forest','XGBoost','LightGBM','SVM','Logistic Regression','Naive Bayes']
const FEATURES   = ['TF-IDF','Bag of Words','N-grams (1-3)','Word2Vec','Sentence-BERT']
const DATASETS   = ['Q1 Support Tickets (5,420)', 'Q4 2024 Archive (12,300)', 'Demo Dataset (1,000)']

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="glass rounded-xl px-3 py-2 text-xs" style={{ border: '1px solid rgba(99,102,241,0.3)' }}>
      <p className="font-semibold text-white mb-1">Epoch {label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }}>{p.name}: <strong>{typeof p.value === 'number' ? p.value.toFixed(3) : p.value}</strong></p>
      ))}
    </div>
  )
}

export default function ModelTraining() {
  const { training, startTraining, stopTraining, updateTraining } = useAppStore()
  const [selectedAlgo, setSelectedAlgo] = useState('Random Forest')
  const [selectedFeature, setSelectedFeature] = useState('TF-IDF')
  const [selectedDataset, setSelectedDataset] = useState(DATASETS[0])
  const [epochs, setEpochs] = useState(20)
  const [lr, setLr] = useState('0.001')
  const [batchSize, setBatchSize] = useState('32')
  const [showConfusion, setShowConfusion] = useState(false)
  const intervalRef = useRef(null)

  const handleStart = () => {
    startTraining()
    let ep = 0
    const accHistory = []
    const lossHistory = []

    intervalRef.current = setInterval(() => {
      ep++
      const acc  = Math.min(0.97, 0.60 + ep * 0.018 + Math.random() * 0.01)
      const loss = Math.max(0.05, 0.95 - ep * 0.042 + Math.random() * 0.015)
      const valAcc  = Math.min(0.95, acc - 0.02 + Math.random() * 0.015)
      const valLoss = Math.max(0.07, loss + 0.02 + Math.random() * 0.01)

      accHistory.push({ epoch: ep, train: +acc.toFixed(4), val: +valAcc.toFixed(4) })
      lossHistory.push({ epoch: ep, train: +loss.toFixed(4), val: +valLoss.toFixed(4) })

      updateTraining({
        progress: (ep / epochs) * 100,
        currentEpoch: ep,
        totalEpochs: epochs,
        accuracy: [...accHistory],
        loss: [...lossHistory],
      })

      if (ep >= epochs) {
        clearInterval(intervalRef.current)
        stopTraining()
      }
    }, 280)
  }

  const handleStop = () => {
    clearInterval(intervalRef.current)
    stopTraining()
  }

  useEffect(() => () => clearInterval(intervalRef.current), [])

  const bestModel = [...ML_MODELS].sort((a, b) => b.accuracy - a.accuracy)[0]
  const currentAcc = training.accuracy.length
    ? training.accuracy[training.accuracy.length - 1]?.train
    : null

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Brain size={22} style={{ color: '#8b5cf6' }} /> Model Training Center
          </h2>
          <p className="text-sm mt-0.5" style={{ color: '#475569' }}>
            Train, compare, and export ML models for ticket classification
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm"
          style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)', color: '#818cf8' }}>
          <Award size={14} /> Best: {bestModel.name} ({bestModel.accuracy}%)
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Config Panel */}
        <div className="space-y-4">
          <GlowCard className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Settings2 size={15} style={{ color: '#6366f1' }} />
              <span className="text-sm font-semibold text-white">Training Configuration</span>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-[11px] font-medium mb-1.5 block" style={{ color: '#475569' }}>Algorithm</label>
                <select value={selectedAlgo} onChange={e => setSelectedAlgo(e.target.value)} className="input-dark text-sm">
                  {ALGORITHMS.map(a => <option key={a}>{a}</option>)}
                </select>
              </div>
              <div>
                <label className="text-[11px] font-medium mb-1.5 block" style={{ color: '#475569' }}>Feature Extraction</label>
                <select value={selectedFeature} onChange={e => setSelectedFeature(e.target.value)} className="input-dark text-sm">
                  {FEATURES.map(f => <option key={f}>{f}</option>)}
                </select>
              </div>
              <div>
                <label className="text-[11px] font-medium mb-1.5 block" style={{ color: '#475569' }}>Dataset</label>
                <select value={selectedDataset} onChange={e => setSelectedDataset(e.target.value)} className="input-dark text-sm">
                  {DATASETS.map(d => <option key={d}>{d}</option>)}
                </select>
              </div>

              <div className="divider" />

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-medium mb-1.5 block" style={{ color: '#475569' }}>Epochs</label>
                  <input type="number" value={epochs} onChange={e => setEpochs(+e.target.value)} className="input-dark text-sm" min={1} max={100} />
                </div>
                <div>
                  <label className="text-[11px] font-medium mb-1.5 block" style={{ color: '#475569' }}>Batch Size</label>
                  <input type="number" value={batchSize} onChange={e => setBatchSize(e.target.value)} className="input-dark text-sm" />
                </div>
                <div>
                  <label className="text-[11px] font-medium mb-1.5 block" style={{ color: '#475569' }}>Learning Rate</label>
                  <input type="text" value={lr} onChange={e => setLr(e.target.value)} className="input-dark text-sm" />
                </div>
                <div>
                  <label className="text-[11px] font-medium mb-1.5 block" style={{ color: '#475569' }}>Test Split</label>
                  <input type="text" defaultValue="0.2" className="input-dark text-sm" />
                </div>
              </div>

              <div className="flex gap-2 pt-1">
                {!training.isRunning ? (
                  <button onClick={handleStart}
                    className="btn-primary flex items-center gap-2 flex-1 justify-center text-sm">
                    <Play size={14} /> Start Training
                  </button>
                ) : (
                  <button onClick={handleStop}
                    className="flex items-center gap-2 flex-1 justify-center text-sm py-2.5 rounded-xl font-semibold"
                    style={{ background: 'rgba(239,68,68,0.15)', color: '#f87171', border: '1px solid rgba(239,68,68,0.3)' }}>
                    <Square size={14} /> Stop
                  </button>
                )}
                <button className="btn-ghost px-3 flex items-center gap-1 text-sm">
                  <Download size={13} /> Export
                </button>
              </div>
            </div>
          </GlowCard>

          {/* Training Progress */}
          {(training.isRunning || training.accuracy.length > 0) && (
            <GlowCard className="p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-white">Training Progress</span>
                <span className="text-[11px] font-mono" style={{ color: '#6366f1' }}>
                  Epoch {training.currentEpoch}/{training.totalEpochs}
                </span>
              </div>
              <div className="progress-bar mb-3" style={{ height: 8 }}>
                <motion.div className="progress-fill" style={{ height: '100%' }}
                  animate={{ width: `${training.progress}%` }}
                  transition={{ duration: 0.3 }} />
              </div>
              {currentAcc && (
                <div className="grid grid-cols-2 gap-2 text-center">
                  <div className="p-2 rounded-xl" style={{ background: 'rgba(99,102,241,0.08)' }}>
                    <div className="text-lg font-black font-mono" style={{ color: '#818cf8' }}>
                      {(currentAcc * 100).toFixed(1)}%
                    </div>
                    <div className="text-[10px]" style={{ color: '#334155' }}>Train Acc</div>
                  </div>
                  <div className="p-2 rounded-xl" style={{ background: 'rgba(16,185,129,0.08)' }}>
                    <div className="text-lg font-black font-mono" style={{ color: '#34d399' }}>
                      {training.loss.length > 0 ? (training.loss[training.loss.length - 1]?.train * 100).toFixed(1) : '—'}%
                    </div>
                    <div className="text-[10px]" style={{ color: '#334155' }}>Val Loss</div>
                  </div>
                </div>
              )}
              {training.isRunning && (
                <div className="mt-3 text-[11px] text-center" style={{ color: '#334155' }}>
                  <RefreshCw size={10} className="inline mr-1 animate-spin" />
                  Training {selectedAlgo} with {selectedFeature}…
                </div>
              )}
            </GlowCard>
          )}
        </div>

        {/* Charts */}
        <div className="xl:col-span-2 space-y-4">
          {/* Accuracy / Loss charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <GlowCard className="p-5">
              <h3 className="text-sm font-semibold text-white mb-4">Accuracy Curve</h3>
              {training.accuracy.length > 0 ? (
                <ResponsiveContainer width="100%" height={160}>
                  <LineChart data={training.accuracy} margin={{ left: -20, right: 5, top: 5, bottom: 0 }}>
                    <CartesianGrid stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="epoch" tick={{ fill: '#334155', fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis domain={[0.5, 1]} tick={{ fill: '#334155', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v*100).toFixed(0)}%`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Line type="monotone" dataKey="train" name="Train" stroke="#6366f1" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="val"   name="Val"   stroke="#10b981" strokeWidth={2} dot={false} strokeDasharray="4 2" />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-40 flex items-center justify-center text-sm" style={{ color: '#334155' }}>
                  Start training to see accuracy curve
                </div>
              )}
            </GlowCard>

            <GlowCard className="p-5">
              <h3 className="text-sm font-semibold text-white mb-4">Loss Curve</h3>
              {training.loss.length > 0 ? (
                <ResponsiveContainer width="100%" height={160}>
                  <LineChart data={training.loss} margin={{ left: -20, right: 5, top: 5, bottom: 0 }}>
                    <CartesianGrid stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="epoch" tick={{ fill: '#334155', fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#334155', fontSize: 10 }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Line type="monotone" dataKey="train" name="Train" stroke="#f59e0b" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="val"   name="Val"   stroke="#ef4444" strokeWidth={2} dot={false} strokeDasharray="4 2" />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-40 flex items-center justify-center text-sm" style={{ color: '#334155' }}>
                  Start training to see loss curve
                </div>
              )}
            </GlowCard>
          </div>

          {/* Model Comparison Table */}
          <GlowCard className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <BarChart2 size={15} style={{ color: '#6366f1' }} />
              <h3 className="text-sm font-semibold text-white">Model Comparison</h3>
              <span className="ml-auto text-[10px] px-2 py-0.5 rounded-full"
                style={{ background: 'rgba(16,185,129,0.1)', color: '#34d399', border: '1px solid rgba(16,185,129,0.2)' }}>
                Best model highlighted
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-[12px]">
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    {['Model', 'Accuracy', 'Precision', 'Recall', 'F1-Score', 'Train Time', 'Status'].map(h => (
                      <th key={h} className="text-left py-2 px-3 font-medium" style={{ color: '#334155' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ML_MODELS.map((m, i) => {
                    const isBest = m.name === bestModel.name
                    return (
                      <motion.tr key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.06 }}
                        className="transition-all"
                        style={{
                          borderBottom: '1px solid rgba(255,255,255,0.03)',
                          background: isBest ? 'rgba(99,102,241,0.08)' : 'transparent',
                        }}>
                        <td className="py-2.5 px-3">
                          <div className="flex items-center gap-2">
                            {isBest && <Award size={12} style={{ color: '#fbbf24' }} />}
                            <span style={{ color: isBest ? '#a5b4fc' : '#94a3b8' }}>{m.name}</span>
                          </div>
                        </td>
                        <td className="py-2.5 px-3 font-mono font-semibold" style={{ color: '#10b981' }}>{m.accuracy}%</td>
                        <td className="py-2.5 px-3 font-mono" style={{ color: '#94a3b8' }}>{m.precision}%</td>
                        <td className="py-2.5 px-3 font-mono" style={{ color: '#94a3b8' }}>{m.recall}%</td>
                        <td className="py-2.5 px-3 font-mono" style={{ color: '#94a3b8' }}>{m.f1}%</td>
                        <td className="py-2.5 px-3 font-mono" style={{ color: '#475569' }}>{m.training}</td>
                        <td className="py-2.5 px-3">
                          <span className="badge"
                            style={{
                              background: m.status === 'active' ? 'rgba(16,185,129,0.15)' : 'rgba(99,102,241,0.1)',
                              color: m.status === 'active' ? '#34d399' : m.status === 'trained' ? '#818cf8' : '#94a3b8',
                              border: m.status === 'active' ? '1px solid rgba(16,185,129,0.3)' : '1px solid rgba(99,102,241,0.2)',
                            }}>
                            {m.status === 'active' ? '● Active' : m.status === 'trained' ? 'Trained' : 'Available'}
                          </span>
                        </td>
                      </motion.tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </GlowCard>

          {/* Confusion Matrix (mock) */}
          <GlowCard className="p-5">
            <button className="flex items-center gap-2 w-full" onClick={() => setShowConfusion(v => !v)}>
              <span className="text-sm font-semibold text-white">Confusion Matrix (Random Forest)</span>
              <ChevronDown size={14} className={`ml-auto transition-transform ${showConfusion ? 'rotate-180' : ''}`} style={{ color: '#475569' }} />
            </button>
            <AnimatePresence>
              {showConfusion && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }} className="mt-4 overflow-hidden">
                  <div className="grid grid-cols-5 gap-1">
                    {['Billing','Technical','Login','Account','Refund'].map((label, i) => (
                      <div key={i} className="text-[9px] text-center py-1 truncate" style={{ color: '#475569' }}>{label}</div>
                    ))}
                    {[
                      [94, 3, 1, 1, 1], [2, 91, 3, 2, 2], [1, 4, 90, 3, 2],
                      [2, 2, 2, 92, 2], [3, 1, 1, 1, 94],
                    ].map((row, ri) =>
                      row.map((val, ci) => (
                        <div key={`${ri}-${ci}`}
                          className="aspect-square flex items-center justify-center text-[11px] font-mono font-bold rounded"
                          style={{
                            background: ri === ci ? `rgba(99,102,241,${val/100 * 0.6 + 0.1})` : `rgba(239,68,68,${(100-val)/100 * 0.15})`,
                            color: ri === ci ? '#a5b4fc' : '#64748b',
                          }}>
                          {val}
                        </div>
                      ))
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </GlowCard>
        </div>
      </div>
    </div>
  )
}
