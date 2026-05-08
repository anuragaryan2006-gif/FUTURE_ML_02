import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

export default function StatCard({ icon: Icon, label, value, sub, trend, trendVal, color = '#6366f1', delay = 0 }) {
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus
  const trendColor = trend === 'up' ? '#34d399' : trend === 'down' ? '#f87171' : '#94a3b8'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -4, boxShadow: `0 0 40px ${color}33` }}
      className="glass rounded-2xl p-5 relative overflow-hidden"
    >
      {/* Background glow blob */}
      <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full blur-2xl pointer-events-none"
        style={{ background: color, opacity: 0.12 }} />

      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: `${color}20`, border: `1px solid ${color}30` }}>
          {Icon && <Icon size={18} style={{ color }} />}
        </div>
        {trend && (
          <div className="flex items-center gap-1 px-2 py-0.5 rounded-lg"
            style={{ background: `${trendColor}15`, border: `1px solid ${trendColor}30` }}>
            <TrendIcon size={11} style={{ color: trendColor }} />
            <span className="text-[11px] font-semibold" style={{ color: trendColor }}>{trendVal}</span>
          </div>
        )}
      </div>

      <div className="text-2xl font-bold text-white mb-0.5 font-mono tracking-tight">{value}</div>
      <div className="text-[12px] font-medium" style={{ color: '#64748b' }}>{label}</div>
      {sub && <div className="text-[11px] mt-1" style={{ color: '#334155' }}>{sub}</div>}
    </motion.div>
  )
}
