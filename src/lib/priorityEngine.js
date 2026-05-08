// Priority Prediction Engine

const URGENT_KEYWORDS = [
  'urgent','critical','asap','immediately','emergency','now','right now',
  'as soon as possible','cannot wait','please help','desperate','escalate',
  'outage','down','broken','production','revenue loss','losing money',
  'data loss','breach','hacked','compromised','legal','lawsuit','sla',
]

const FRUSTRATION_KEYWORDS = [
  'terrible','horrible','awful','worst','disgusting','unacceptable','ridiculous',
  'furious','angry','frustrated','disappointed','upset','fed up','done with',
  'never again','scam','fraud','liar','incompetent','useless','waste',
  'wasted','ridiculous','absurd','pathetic','shameful','embarrassing',
]

const REPETITION_MARKERS = [
  'again','second time','third time','multiple times','already contacted',
  'still not resolved','still waiting','days','weeks','months','no response',
  'keep getting','same issue','still the same','nothing has changed',
  'follow up','following up','ticket number','reference number',
]

const SEVERITY_KEYWORDS = {
  critical: ['data loss','breach','hacked','down','outage','revenue','production','legal','lawsuit','gdpr'],
  high:     ['broken','error','crash','cannot access','not working','payment failed','locked out','urgent'],
  medium:   ['slow','delay','issue','problem','incorrect','wrong','missing','failed'],
  low:      ['question','how to','suggestion','feature','update','request','information','when'],
}

export function predictPriority(text) {
  const lower = text.toLowerCase()
  const words = lower.split(/\s+/)

  // Score components
  let urgencyScore     = 0
  let frustrationScore = 0
  let repetitionScore  = 0
  let severityScore    = 0

  // Urgency
  URGENT_KEYWORDS.forEach(kw => {
    if (lower.includes(kw)) urgencyScore += 1
  })

  // Frustration
  FRUSTRATION_KEYWORDS.forEach(kw => {
    if (lower.includes(kw)) frustrationScore += 1
  })

  // Repetition / follow-up
  REPETITION_MARKERS.forEach(kw => {
    if (lower.includes(kw)) repetitionScore += 0.8
  })

  // Severity
  SEVERITY_KEYWORDS.critical.forEach(kw => { if (lower.includes(kw)) severityScore += 3 })
  SEVERITY_KEYWORDS.high.forEach(kw =>     { if (lower.includes(kw)) severityScore += 2 })
  SEVERITY_KEYWORDS.medium.forEach(kw =>   { if (lower.includes(kw)) severityScore += 1 })
  SEVERITY_KEYWORDS.low.forEach(kw =>      { if (lower.includes(kw)) severityScore += 0.2 })

  // Exclamation marks boost urgency
  const exclamations = (text.match(/!/g) || []).length
  urgencyScore += exclamations * 0.5

  // ALL CAPS words boost frustration
  const capsWords = (text.match(/\b[A-Z]{3,}\b/g) || []).length
  frustrationScore += capsWords * 0.7

  // Compute composite score
  const composite = (urgencyScore * 2.5) + (frustrationScore * 1.8) + (repetitionScore * 1.2) + severityScore

  // Map to priority
  let priority, urgencyLevel, priorityScore
  if (composite >= 8) {
    priority = 'Critical'
    urgencyLevel = 'Extreme'
    priorityScore = Math.min(0.98, 0.85 + composite * 0.01)
  } else if (composite >= 5) {
    priority = 'High'
    urgencyLevel = 'High'
    priorityScore = Math.min(0.92, 0.70 + composite * 0.02)
  } else if (composite >= 2) {
    priority = 'Medium'
    urgencyLevel = 'Moderate'
    priorityScore = Math.min(0.85, 0.55 + composite * 0.03)
  } else {
    priority = 'Low'
    urgencyLevel = 'Low'
    priorityScore = Math.max(0.4, 0.6 - composite * 0.05)
  }

  return {
    priority,
    urgencyLevel,
    confidence: priorityScore,
    scores: {
      urgency:     Math.min(10, urgencyScore * 1.5),
      frustration: Math.min(10, frustrationScore * 1.5),
      repetition:  Math.min(10, repetitionScore * 2),
      severity:    Math.min(10, severityScore),
      composite:   Math.min(10, composite),
    },
    detectedKeywords: {
      urgent:      URGENT_KEYWORDS.filter(kw => lower.includes(kw)),
      frustration: FRUSTRATION_KEYWORDS.filter(kw => lower.includes(kw)),
      repetition:  REPETITION_MARKERS.filter(kw => lower.includes(kw)),
    },
    slaRisk: composite >= 6 ? 'High SLA Breach Risk' : composite >= 3 ? 'Moderate Risk' : 'Low Risk',
    estimatedResponseTime: priority === 'Critical' ? '< 1 hour' : priority === 'High' ? '< 4 hours' : priority === 'Medium' ? '< 24 hours' : '< 72 hours',
  }
}

export const PRIORITY_COLORS = {
  Critical: { bg: 'rgba(239,68,68,0.15)',  border: 'rgba(239,68,68,0.4)',  text: '#f87171', glow: 'rgba(239,68,68,0.3)' },
  High:     { bg: 'rgba(245,158,11,0.15)', border: 'rgba(245,158,11,0.4)', text: '#fbbf24', glow: 'rgba(245,158,11,0.3)' },
  Medium:   { bg: 'rgba(99,102,241,0.15)', border: 'rgba(99,102,241,0.4)', text: '#818cf8', glow: 'rgba(99,102,241,0.3)' },
  Low:      { bg: 'rgba(16,185,129,0.15)', border: 'rgba(16,185,129,0.4)', text: '#34d399', glow: 'rgba(16,185,129,0.3)' },
}
