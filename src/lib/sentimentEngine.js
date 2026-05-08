// Sentiment & Emotion Detection Engine

const POSITIVE_WORDS = [
  'good','great','excellent','amazing','wonderful','fantastic','love','awesome',
  'happy','pleased','satisfied','thank','thanks','appreciate','helpful','resolved',
  'perfect','brilliant','outstanding','superb','delighted','impressed','best',
  'quick','fast','efficient','professional','friendly','easy','simple','clear',
]

const NEGATIVE_WORDS = [
  'bad','terrible','horrible','awful','worst','hate','angry','frustrated',
  'disappointed','upset','annoyed','disgusted','furious','rage','unacceptable',
  'broken','failed','wrong','error','cannot','unable','stuck','waiting','ignored',
  'useless','incompetent','pathetic','ridiculous','waste','problem','issue',
  'never','again','fed up','done','ridiculous','absurd','shameful',
]

const INTENSIFIERS = ['very','really','so','extremely','absolutely','completely','totally','incredibly']
const NEGATORS    = ['not','no','never','cannot','cant','dont','doesnt','wont','neither','nor']

const EMOTION_KEYWORDS = {
  anger:    ['angry','furious','rage','mad','outraged','infuriated','livid','irritated','annoyed','frustrated','enraged'],
  sadness:  ['sad','disappointed','unhappy','depressed','upset','devastated','heartbroken','distressed','lost','hopeless'],
  fear:     ['worried','scared','afraid','anxious','concerned','panic','terrified','nervous','dread','fear'],
  surprise: ['shocked','surprised','amazed','unexpected','unbelievable','astonished','stunned','wow'],
  joy:      ['happy','excited','thrilled','delighted','pleased','love','wonderful','fantastic','great','grateful'],
  disgust:  ['disgusting','revolting','horrible','nasty','awful','terrible','gross','repulsive','unacceptable'],
}

const INTENT_KEYWORDS = {
  complaint:   ['complaint','complain','complaining','not happy','issue','problem','broken','failed','wrong'],
  request:     ['request','please','could you','can you','would you','need','require','want','looking for'],
  inquiry:     ['what','how','when','where','why','question','wondering','curious','know','understand'],
  threat:      ['legal','lawsuit','lawyer','attorney','court','report','regulatory','social media','review','bbb'],
  praise:      ['thank','thanks','appreciate','great job','well done','excellent','wonderful','amazing'],
  escalation:  ['escalate','manager','supervisor','senior','ceo','executive','complaints department','formal'],
}

function countMatches(lower, wordList) {
  return wordList.filter(w => lower.includes(w)).length
}

export function analyzeSentiment(text) {
  const lower = text.toLowerCase()
  const words = lower.split(/\s+/)

  let positiveScore = 0
  let negativeScore = 0
  let intensifierMultiplier = 1

  words.forEach((word, i) => {
    const prevWord = i > 0 ? words[i - 1] : ''
    const isNegated    = NEGATORS.includes(prevWord)
    const isIntensified = INTENSIFIERS.includes(prevWord)
    const mult = isIntensified ? 1.5 : 1

    if (POSITIVE_WORDS.includes(word)) {
      if (isNegated) negativeScore += mult * 0.8
      else positiveScore += mult
    }
    if (NEGATIVE_WORDS.includes(word)) {
      if (isNegated) positiveScore += mult * 0.5
      else negativeScore += mult
    }
  })

  // Exclamations, caps
  const exclamations = (text.match(/!/g) || []).length
  const capsWords    = (text.match(/\b[A-Z]{3,}\b/g) || []).length
  negativeScore += exclamations * 0.3 + capsWords * 0.4

  const total = positiveScore + negativeScore || 1
  const sentimentScore = (positiveScore - negativeScore) / total  // [-1, 1]

  let sentiment, sentimentLabel, sentimentColor
  if (sentimentScore > 0.3) {
    sentiment = 'Positive'; sentimentLabel = 'Positive'; sentimentColor = '#34d399'
  } else if (sentimentScore > 0) {
    sentiment = 'Slightly Positive'; sentimentLabel = 'Slightly Positive'; sentimentColor = '#86efac'
  } else if (sentimentScore > -0.3) {
    sentiment = 'Neutral'; sentimentLabel = 'Neutral'; sentimentColor = '#94a3b8'
  } else if (sentimentScore > -0.6) {
    sentiment = 'Negative'; sentimentLabel = 'Negative'; sentimentColor = '#fb923c'
  } else {
    sentiment = 'Highly Negative'; sentimentLabel = 'Highly Negative'; sentimentColor = '#f87171'
  }

  // Emotions
  const emotionScores = {}
  for (const [emotion, keywords] of Object.entries(EMOTION_KEYWORDS)) {
    emotionScores[emotion] = countMatches(lower, keywords)
  }
  const topEmotion = Object.entries(emotionScores).sort((a, b) => b[1] - a[1])[0]
  const dominantEmotion = topEmotion[1] > 0 ? topEmotion[0] : 'neutral'

  // Intent
  const intentScores = {}
  for (const [intent, keywords] of Object.entries(INTENT_KEYWORDS)) {
    intentScores[intent] = countMatches(lower, keywords)
  }
  const topIntent = Object.entries(intentScores).sort((a, b) => b[1] - a[1])[0]
  const primaryIntent = topIntent[1] > 0 ? topIntent[0] : 'inquiry'

  // Frustration level 0-100
  const frustrationLevel = Math.min(100, Math.round(
    (negativeScore / (total) * 60) + exclamations * 5 + capsWords * 8
  ))

  // Escalation risk
  const escalationRisk = intentScores.threat > 0 || intentScores.escalation > 0 || frustrationLevel > 70

  return {
    sentiment,
    sentimentLabel,
    sentimentColor,
    sentimentScore: Math.round((sentimentScore + 1) * 50), // 0-100
    positiveScore: Math.round(positiveScore * 10) / 10,
    negativeScore: Math.round(negativeScore * 10) / 10,
    dominantEmotion,
    emotionScores,
    primaryIntent,
    intentScores,
    frustrationLevel,
    escalationRisk,
    escalationProbability: escalationRisk ? Math.min(0.95, 0.5 + frustrationLevel / 200) : frustrationLevel / 300,
    toxicLanguage: frustrationLevel > 85,
    spamLikelihood: lower.split(' ').length < 5 ? 0.7 : 0.05,
  }
}

export const EMOTION_EMOJIS = {
  anger: '😠', sadness: '😢', fear: '😨',
  surprise: '😲', joy: '😊', disgust: '🤢', neutral: '😐',
}

export const EMOTION_COLORS = {
  anger: '#ef4444', sadness: '#3b82f6', fear: '#8b5cf6',
  surprise: '#f59e0b', joy: '#10b981', disgust: '#6b7280', neutral: '#94a3b8',
}
