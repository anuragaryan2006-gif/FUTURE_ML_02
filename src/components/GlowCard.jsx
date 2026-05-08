import { motion } from 'framer-motion'

export default function GlowCard({ children, className = '', glowColor = 'rgba(99,102,241,0.15)', style = {}, onClick }) {
  return (
    <motion.div
      whileHover={{ y: -3, boxShadow: `0 0 40px ${glowColor}` }}
      transition={{ duration: 0.25 }}
      onClick={onClick}
      className={`glass rounded-2xl ${onClick ? 'cursor-pointer' : ''} ${className}`}
      style={{ ...style }}
    >
      {children}
    </motion.div>
  )
}
