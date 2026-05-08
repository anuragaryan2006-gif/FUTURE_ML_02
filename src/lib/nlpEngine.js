// NLP Engine — browser-side ticket analysis pipeline

const STOPWORDS = new Set([
  'i','me','my','myself','we','our','ours','ourselves','you','your','yours',
  'he','him','his','she','her','hers','it','its','they','them','their',
  'what','which','who','whom','this','that','these','those','am','is','are',
  'was','were','be','been','being','have','has','had','do','does','did',
  'will','would','could','should','may','might','shall','can','need','dare',
  'a','an','the','and','but','or','nor','for','yet','so','at','by','for',
  'in','of','on','to','up','as','into','than','then','also','just','not',
  'no','nor','only','own','same','than','too','very','both','few','more',
])

const CONTRACTIONS = {
  "can't": 'cannot', "won't": 'will not', "n't": ' not',
  "i'm": 'i am', "i've": 'i have', "i'll": 'i will', "i'd": 'i would',
  "it's": 'it is', "that's": 'that is', "there's": 'there is',
  "they're": 'they are', "we're": 'we are', "you're": 'you are',
  "he's": 'he is', "she's": 'she is', "what's": 'what is',
  "don't": 'do not', "doesn't": 'does not', "didn't": 'did not',
  "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not',
  "weren't": 'were not', "hasn't": 'has not', "haven't": 'have not',
  "hadn't": 'had not', "wouldn't": 'would not', "shouldn't": 'should not',
  "couldn't": 'could not', "let's": 'let us',
}

// Simple suffix stemmer
function stem(word) {
  if (word.length <= 3) return word
  if (word.endsWith('ing'))  return word.slice(0, -3)
  if (word.endsWith('tion')) return word.slice(0, -3)
  if (word.endsWith('ed'))   return word.slice(0, -2)
  if (word.endsWith('es'))   return word.slice(0, -2)
  if (word.endsWith('er'))   return word.slice(0, -2)
  if (word.endsWith('ly'))   return word.slice(0, -2)
  if (word.endsWith('s') && word.length > 4) return word.slice(0, -1)
  return word
}

// Expand contractions
function expandContractions(text) {
  let result = text.toLowerCase()
  for (const [k, v] of Object.entries(CONTRACTIONS)) {
    result = result.replace(new RegExp(k.replace(/'/g, "[''']"), 'g'), v)
  }
  return result
}

// Remove URLs, emails, special chars
function removeNoise(text) {
  return text
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/\S+@\S+\.\S+/g, ' ')
    .replace(/[^\w\s'-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

// Remove emojis
function removeEmojis(text) {
  return text.replace(/[\u{1F300}-\u{1FFFF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]/gu, ' ')
}

export function tokenize(text) {
  return text.toLowerCase().split(/\s+/).filter(t => t.length > 1)
}

export function preprocess(rawText) {
  let text = rawText
  text = removeEmojis(text)
  text = expandContractions(text)
  text = removeNoise(text)
  text = text.toLowerCase()

  const tokens = tokenize(text)
  const filtered = tokens.filter(t => !STOPWORDS.has(t) && t.length > 2)
  const stemmed  = filtered.map(stem)

  return {
    original: rawText,
    cleaned: text,
    tokens,
    filteredTokens: filtered,
    stemmedTokens: stemmed,
    tokenCount: tokens.length,
    filteredCount: filtered.length,
  }
}

// Simple TF-IDF scoring against keyword sets
export function computeTFIDF(tokens, keywordSets) {
  const freq = {}
  tokens.forEach(t => { freq[t] = (freq[t] || 0) + 1 })
  const total = tokens.length || 1

  const scores = {}
  for (const [category, keywords] of Object.entries(keywordSets)) {
    let score = 0
    keywords.forEach(kw => {
      const tf = (freq[kw] || 0) / total
      const idf = Math.log(10 / (keywords.filter(k => k === kw).length + 1)) + 1
      score += tf * idf
    })
    scores[category] = score
  }
  return scores
}

export function extractNgrams(tokens, n = 2) {
  const ngrams = []
  for (let i = 0; i <= tokens.length - n; i++) {
    ngrams.push(tokens.slice(i, i + n).join(' '))
  }
  return ngrams
}

export const nlpPipelineSteps = [
  'Noise Removal & URL Stripping',
  'Emoji & Special Character Handling',
  'Contraction Expansion',
  'Lowercasing & Normalization',
  'Tokenization',
  'Stopword Removal',
  'Stemming & Lemmatization',
  'N-gram Extraction',
  'TF-IDF Feature Computation',
  'Vector Embedding Generation',
  'Model Inference',
  'Confidence Calibration',
]
