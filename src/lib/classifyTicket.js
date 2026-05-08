import { preprocess, computeTFIDF, extractNgrams } from './nlpEngine.js'

export const CATEGORIES = [
  'Billing Issues',
  'Technical Problems',
  'Login & Authentication',
  'Account Management',
  'Refund Requests',
  'Subscription Problems',
  'Feature Requests',
  'Security Concerns',
  'Bug Reports',
  'General Queries',
]

const CATEGORY_KEYWORDS = {
  'Billing Issues': [
    'bill','billing','charge','charged','invoice','payment','pay','paid','fee','fees',
    'cost','price','pricing','credit','debit','card','transaction','overcharged','amount',
    'receipt','subscription','monthly','annual','renewal','currency','refund','dispute',
  ],
  'Technical Problems': [
    'error','broken','crash','not working','issue','problem','fail','failed','down',
    'outage','slow','performance','loading','timeout','server','connection','network',
    '502','503','500','404','bug','glitch','freeze','hang','unresponsive','technical',
  ],
  'Login & Authentication': [
    'login','log in','sign in','password','forgot','reset','authentication','auth',
    'otp','two factor','2fa','mfa','token','session','expire','locked','account locked',
    'credential','username','email','access','unauthorized','403',
  ],
  'Account Management': [
    'account','profile','update','change','delete','deactivate','close','cancel',
    'settings','preference','username','email','phone','address','information',
    'merge','transfer','upgrade','downgrade','manage','dashboard',
  ],
  'Refund Requests': [
    'refund','money back','return','reimburse','reimbursement','chargeback',
    'dispute','credit back','reversal','refunded','full refund','partial refund',
    'cashback','back','return money','paid back',
  ],
  'Subscription Problems': [
    'subscription','subscribe','unsubscribe','plan','tier','upgrade','downgrade',
    'cancel subscription','auto renew','auto-renew','renewal','trial','free trial',
    'premium','basic','enterprise','pro plan','switched',
  ],
  'Feature Requests': [
    'feature','request','add','suggestion','suggest','would like','want','wish',
    'could you','can you','please add','improvement','enhance','missing','need',
    'wishlist','idea','proposal','functionality','capability','implement',
  ],
  'Security Concerns': [
    'security','hack','hacked','breach','compromised','suspicious','unauthorized',
    'fraud','phishing','scam','stolen','data leak','privacy','gdpr','vulnerability',
    'malware','virus','access','strange','weird activity','report',
  ],
  'Bug Reports': [
    'bug','reproduce','steps','expected','actual','screenshot','version','browser',
    'os','operating system','platform','regression','workaround','temporary fix',
    'defect','flaw','incorrect','wrong','mismatch','ui bug','display',
  ],
  'General Queries': [
    'how','what','when','where','help','support','question','query','information',
    'know','tell','explain','guide','documentation','faq','tutorial','contact',
    'hello','hi','dear','team','thanks','thank you','appreciate',
  ],
}

export function classifyTicket(text) {
  const { stemmedTokens, filteredTokens } = preprocess(text)
  const allTokens = [...stemmedTokens, ...filteredTokens]
  const ngrams = extractNgrams(filteredTokens, 2)
  const tokenSet = [...allTokens, ...ngrams]

  const scores = computeTFIDF(tokenSet, CATEGORY_KEYWORDS)

  // Direct keyword boost
  const lowerText = text.toLowerCase()
  for (const [cat, kws] of Object.entries(CATEGORY_KEYWORDS)) {
    kws.forEach(kw => {
      if (lowerText.includes(kw)) {
        scores[cat] = (scores[cat] || 0) + 0.15
      }
    })
  }

  const total = Object.values(scores).reduce((a, b) => a + b, 0) || 1
  const normalized = {}
  for (const [k, v] of Object.entries(scores)) {
    normalized[k] = v / total
  }

  const sorted = Object.entries(normalized).sort((a, b) => b[1] - a[1])
  const topCategory = sorted[0][0]
  const confidence  = Math.min(0.97, Math.max(0.45, sorted[0][1] * 3.5 + 0.3))

  // Build confidence distribution for top 5
  const distribution = sorted.slice(0, 5).map(([cat, score]) => ({
    category: cat,
    confidence: Math.min(0.99, score * 3.5 + 0.3),
    color: CATEGORY_COLORS[cat],
  }))

  // Normalize distribution to sum to ~1
  const distSum = distribution.reduce((a, b) => a + b.confidence, 0)
  distribution.forEach(d => { d.confidence = Math.min(0.99, d.confidence / distSum * confidence * 1.6) })
  distribution[0].confidence = confidence

  return {
    category: topCategory,
    confidence,
    distribution,
    allScores: normalized,
  }
}

export const CATEGORY_COLORS = {
  'Billing Issues':        '#fbbf24',
  'Technical Problems':    '#60a5fa',
  'Login & Authentication':'#a78bfa',
  'Account Management':    '#34d399',
  'Refund Requests':       '#f87171',
  'Subscription Problems': '#fb923c',
  'Feature Requests':      '#38bdf8',
  'Security Concerns':     '#f472b6',
  'Bug Reports':           '#e879f9',
  'General Queries':       '#94a3b8',
}

export const CATEGORY_ICONS = {
  'Billing Issues':        '💳',
  'Technical Problems':    '⚙️',
  'Login & Authentication':'🔐',
  'Account Management':    '👤',
  'Refund Requests':       '💰',
  'Subscription Problems': '📋',
  'Feature Requests':      '✨',
  'Security Concerns':     '🛡️',
  'Bug Reports':           '🐛',
  'General Queries':       '💬',
}
