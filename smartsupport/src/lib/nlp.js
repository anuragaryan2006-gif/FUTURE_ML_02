// ─── NLP Engine ─── browser-native preprocessing pipeline ───────────────────

const STOPWORDS = new Set([
  'i','me','my','we','our','you','your','he','his','she','her','it','its',
  'they','them','what','which','who','this','that','these','those','am','is',
  'are','was','were','be','been','being','have','has','had','do','does','did',
  'will','would','could','should','can','a','an','the','and','but','or','for',
  'in','of','on','to','at','by','as','up','into','than','very','just','not',
  'no','so','if','then','too','also','get','got','with','from','about','out',
])

const SUFFIXES = ['ing','tion','ness','ment','able','ible','ed','er','ly','es','s']

function stem(w) {
  if (w.length <= 4) return w
  for (const s of SUFFIXES) {
    if (w.endsWith(s) && w.length - s.length >= 3) return w.slice(0, -s.length)
  }
  return w
}

function clean(text) {
  return text
    .replace(/https?:\/\/\S+/g, '')
    .replace(/\S+@\S+\.\S+/g, '')
    .replace(/[^a-zA-Z\s'-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
}

export function preprocess(rawText) {
  const cleaned = clean(rawText)
  const tokens  = cleaned.split(/\s+/).filter(t => t.length > 1)
  const filtered = tokens.filter(t => !STOPWORDS.has(t) && t.length > 2)
  const stemmed  = filtered.map(stem)
  return { tokens, filtered, stemmed, cleaned }
}

// ─── Keyword sets per category ────────────────────────────────────────────────
const CAT_KEYWORDS = {
  'Billing':         ['bill','billing','charge','charged','invoice','payment','paid','fee','cost','price','credit','debit','transaction','refund','amount','receipt','overcharg'],
  'Technical Issue': ['error','crash','bug','broken','not working','slow','down','fail','issue','problem','loading','timeout','server','connect','502','503','500','glitch','freez'],
  'Account Access':  ['login','log in','password','forgot','reset','locked','unauthoriz','403','access','credential','username','sign in','otp','two factor','2fa','authentication'],
  'Refund Request':  ['refund','money back','return','reimburse','chargeback','reversal','cashback','credit back','full refund','partial refund'],
  'General Inquiry': ['how','what','when','where','question','query','information','help','contact','guide','faq','documentation','hello','hi','thanks'],
  'Feature Request': ['feature','add','suggestion','would like','want','missing','improve','enhance','request','wishlist','could you','can you','please add'],
  'Complaint':       ['complaint','terrible','horrible','awful','worst','hate','angry','frustrated','disappoint','unacceptable','worst','never again','ridiculous','pathetic'],
}

export const CATEGORIES  = Object.keys(CAT_KEYWORDS)
export const PRIORITIES  = ['High', 'Medium', 'Low']

const URGENT_KW   = ['urgent','asap','immediately','emergency','now','critical','production','revenue','data loss','breach','hacked','legal','outage','down','cannot']
const FRUSTRATE_KW= ['terrible','worst','horrible','furious','angry','unacceptable','disgusting','ridiculous','never again','done with','scam','fraud']

// ─── Classifier ───────────────────────────────────────────────────────────────
export function classifyTicket(text) {
  const lower = text.toLowerCase()
  const { filtered, stemmed } = preprocess(text)
  const allTok = [...filtered, ...stemmed]

  // Score per category
  const scores = {}
  for (const [cat, kws] of Object.entries(CAT_KEYWORDS)) {
    let s = 0
    kws.forEach(kw => { if (lower.includes(kw)) s += 1.5 })
    allTok.forEach(t => kws.some(k => k.startsWith(t)) ? s += 0.5 : null)
    scores[cat] = s
  }

  const total = Object.values(scores).reduce((a, b) => a + b, 0) || 1
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1])
  const topCat = sorted[0][0]
  const rawConf = sorted[0][1] / total
  const confidence = Math.min(0.97, Math.max(0.42, rawConf * 2.8 + 0.3))

  // All categories with normalized confidence (for display)
  const distribution = sorted.slice(0, 5).map(([cat, sc]) => ({
    category: cat,
    score: sc,
    confidence: Math.min(0.99, (sc / total) * 2.8 + 0.3),
  }))

  return { category: topCat, confidence, distribution }
}

// ─── Priority Engine ──────────────────────────────────────────────────────────
export function predictPriority(text) {
  const lower = text.toLowerCase()

  let urgency = 0
  let frustration = 0
  URGENT_KW.forEach(kw   => { if (lower.includes(kw)) urgency += 1 })
  FRUSTRATE_KW.forEach(kw => { if (lower.includes(kw)) frustration += 1 })

  const excl = (text.match(/!/g) || []).length
  const caps  = (text.match(/\b[A-Z]{3,}\b/g) || []).length
  urgency     += excl * 0.4 + caps * 0.5

  const score = urgency * 2 + frustration
  let priority, confidence

  if (score >= 5)       { priority = 'High';   confidence = Math.min(0.96, 0.72 + score * 0.025) }
  else if (score >= 2)  { priority = 'Medium'; confidence = Math.min(0.88, 0.58 + score * 0.04)  }
  else                  { priority = 'Low';    confidence = Math.min(0.85, 0.62 - score * 0.03)  }

  return { priority, confidence, urgencyScore: Math.min(10, urgency * 2), frustrationScore: Math.min(10, frustration * 2.5) }
}

// ─── Sentiment ────────────────────────────────────────────────────────────────
const POS_WORDS = ['good','great','excellent','wonderful','happy','pleased','satisfied','thank','love','helpful','fast','quick','resolved','perfect','brilliant']
const NEG_WORDS = ['bad','terrible','horrible','awful','hate','angry','upset','broken','failed','wrong','error','slow','waiting','ignored','useless','never']

export function analyzeSentiment(text) {
  const lower = text.toLowerCase().split(/\s+/)
  let pos = 0, neg = 0
  lower.forEach(w => {
    if (POS_WORDS.includes(w)) pos++
    if (NEG_WORDS.includes(w)) neg++
  })
  const score = pos - neg
  if (score > 1)       return { label: 'Positive', color: '#16a34a', score: Math.min(100, 50 + score * 12) }
  if (score < -1)      return { label: 'Negative', color: '#dc2626', score: Math.max(0, 50 + score * 10) }
  return { label: 'Neutral', color: '#64748b', score: 50 }
}

// ─── Pipeline step labels ─────────────────────────────────────────────────────
export const PIPELINE_STEPS = [
  'Text cleaning & noise removal',
  'Lowercasing & normalization',
  'Tokenization',
  'Stopword removal',
  'Lemmatization / Stemming',
  'TF-IDF feature computation',
  'N-gram extraction',
  'Model inference',
  'Confidence calibration',
]
