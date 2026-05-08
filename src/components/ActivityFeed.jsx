import { motion } from 'framer-motion'
import { ACTIVITY_FEED } from '../lib/mockData'

const TYPE_COLORS = {
  critical: '#ef4444', info: '#6366f1', warning: '#f59e0b',
  success: '#10b981', danger: '#ef4444',
}
const TYPE_BG = {
  critical: 'rgba(239,68,68,0.1)', info: 'rgba(99,102,241,0.1)',
  warning: 'rgba(245,158,11,0.1)', success: 'rgba(16,185,129,0.1)',
  danger: 'rgba(239,68,68,0.1)',
}

export default function ActivityFeed({ items = ACTIVITY_FEED, maxItems = 8 }) {
  return (
    <div className="space-y-1 custom-scroll" style={{ maxHeight: 320, overflowY: 'auto' }}>
      {items.slice(0, maxItems).map((item, i) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.05 }}
          className="flex items-start gap-3 p-2.5 rounded-xl transition-all"
          style={{ background: 'rgba(255,255,255,0.02)' }}
        >
          <div className="w-2 h-2 rounded-full mt-1.5 shrink-0"
            style={{ background: TYPE_COLORS[item.type] || '#6366f1', boxShadow: `0 0 6px ${TYPE_COLORS[item.type]}` }} />
          <div className="flex-1 min-w-0">
            <p className="text-[12px] leading-snug" style={{ color: '#94a3b8' }}>{item.action}</p>
          </div>
          <span className="text-[10px] whitespace-nowrap shrink-0" style={{ color: '#334155' }}>{item.time}</span>
        </motion.div>
      ))}
    </div>
  )
}
