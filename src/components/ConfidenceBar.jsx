import { motion } from 'framer-motion'

export default function ConfidenceBar({ label, value, color = '#6366f1', delay = 0, showPercent = true }) {
  const pct = Math.round(value * 100)
  return (
    <div className="space-y-1">
      <div className="flex justify-between items-center">
        <span className="text-[12px]" style={{ color: '#94a3b8' }}>{label}</span>
        {showPercent && (
          <span className="text-[12px] font-semibold font-mono" style={{ color }}>{pct}%</span>
        )}
      </div>
      <div className="progress-bar">
        <motion.div
          className="progress-fill"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, delay, ease: [0.4, 0, 0.2, 1] }}
          style={{ background: `linear-gradient(90deg, ${color}99, ${color})` }}
        />
      </div>
    </div>
  )
}
