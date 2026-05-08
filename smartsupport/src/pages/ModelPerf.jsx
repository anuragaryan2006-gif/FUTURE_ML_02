import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts'
import { Award, BarChart, TrendingUp, Info } from 'lucide-react'
import { ML_MODELS } from '../lib/data'

export default function ModelPerf() {
  const navigate = useNavigate()
  const [active, setActive] = useState('Random Forest')
  const best = [...ML_MODELS].sort((a, b) => b.accuracy - a.accuracy)[0]
  const sel  = ML_MODELS.find(m => m.name === active) || ML_MODELS[0]

  const radarData = [
    { metric: 'Accuracy',  value: sel.accuracy  },
    { metric: 'Precision', value: sel.precision  },
    { metric: 'Recall',    value: sel.recall     },
    { metric: 'F1-Score',  value: sel.f1         },
  ]

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Model Performance</h1>
        <div className="breadcrumb">
          <span className="link" onClick={() => navigate('/dashboard')}>Home</span>
          <span className="sep">›</span>
          <span className="cur">Model Performance</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Best Accuracy',  value: `${best.accuracy}%`, cls: 'icon-circle-blue',   icon: TrendingUp },
          { label: 'Best F1-Score',  value: `${best.f1}%`,       cls: 'icon-circle-green',  icon: BarChart  },
          { label: 'Models Trained', value: `${ML_MODELS.length}`, cls: 'icon-circle-purple',icon: Award      },
          { label: 'Top Model',      value: 'RF Classifier',      cls: 'icon-circle-orange', icon: Award   },
        ].map((k, i) => (
          <div key={i} className="card stat-card">
            <div className={`icon-circle ${k.cls}`} style={{ width: 40, height: 40 }}>
              <k.icon size={18} />
            </div>
            <div>
              <div className="stat-label">{k.label}</div>
              <div className="stat-value text-xl font-bold">{k.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-5">
        <div className="card p-5">
          <h2 className="font-semibold text-gray-900 text-sm mb-4">Model Metrics</h2>
          <div className="space-y-4">
            {[
              { label: 'Accuracy', val: sel.accuracy, c: '#4F46E5' },
              { label: 'Precision', val: sel.precision, c: '#22C55E' },
              { label: 'Recall', val: sel.recall, c: '#D97706' },
              { label: 'F1-Score', val: sel.f1, c: '#9333EA' },
            ].map(m => (
              <div key={m.label}>
                <div className="flex justify-between text-xs mb-1.5 font-medium">
                  <span className="text-gray-500">{m.label}</span>
                  <span className="text-gray-900">{m.val}%</span>
                </div>
                <div className="progress">
                  <div className="progress-fill" style={{ width: `${m.val}%`, background: m.c }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5 col-span-2">
          <h2 className="font-semibold text-gray-900 text-sm mb-4">Metric Analysis (Radar)</h2>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
              <PolarGrid stroke="#E5E7EB" />
              <PolarAngleAxis dataKey="metric" tick={{ fontSize: 10, fill: '#9CA3AF' }} />
              <Radar name={sel.name} dataKey="value" stroke="#4F46E5" fill="#4F46E5" fillOpacity={0.1} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card overflow-hidden">
        <table className="table-base">
          <thead>
            <tr>
              <th>Model</th><th>Accuracy</th><th>F1-Score</th><th>Train Time</th><th>Status</th>
            </tr>
          </thead>
          <tbody>
            {ML_MODELS.map(m => (
              <tr key={m.name}>
                <td className="font-bold text-gray-700">{m.name}</td>
                <td className="text-green-600 font-bold">{m.accuracy}%</td>
                <td>{m.f1}%</td>
                <td className="text-xs text-gray-400 font-mono">{m.trainTime}</td>
                <td><span className={`badge ${m.status === 'active' ? 'badge-blue' : 'badge-gray'}`}>{m.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
