// ─── Mock Data for SmartSupport Classifier ────────────────────────────────────

export const SAMPLE_TICKETS = [
  { id: 'TK-1001', subject: 'Double charged for subscription',         text: 'I was charged twice this month for my annual subscription. Please refund the extra charge immediately.', category: 'Billing',         priority: 'High',   sentiment: 'Negative', confidence: 0.93, status: 'Open',       created: '2025-05-07', agent: 'Sarah K.' },
  { id: 'TK-1002', subject: 'Cannot log into my account',              text: 'I keep getting a 403 error when trying to log in. Tried resetting my password twice but still cannot access.', category: 'Account Access',  priority: 'High',   sentiment: 'Negative', confidence: 0.91, status: 'In Progress', created: '2025-05-07', agent: 'Mike R.' },
  { id: 'TK-1003', subject: 'Add dark mode to mobile app',             text: 'Would love to see a dark mode option in the mobile app. It would help a lot for late-night usage.', category: 'Feature Request', priority: 'Low',    sentiment: 'Positive', confidence: 0.88, status: 'Open',       created: '2025-05-07', agent: 'Jenny L.' },
  { id: 'TK-1004', subject: 'Dashboard loads very slowly',             text: 'Since the latest update the dashboard takes over 30 seconds to load. This is affecting our daily workflow.', category: 'Technical Issue', priority: 'Medium', sentiment: 'Negative', confidence: 0.87, status: 'In Progress', created: '2025-05-06', agent: 'Mike R.' },
  { id: 'TK-1005', subject: 'Request refund for unused months',        text: 'I cancelled my account last month but was still charged. I need a full refund for the unused subscription period.', category: 'Refund Request',  priority: 'High',   sentiment: 'Negative', confidence: 0.92, status: 'Open',       created: '2025-05-06', agent: 'Sarah K.' },
  { id: 'TK-1006', subject: 'What are your support hours?',            text: 'Hi, could you please let me know your customer support operating hours? I could not find this on the website.', category: 'General Inquiry', priority: 'Low',    sentiment: 'Neutral',  confidence: 0.81, status: 'Resolved',    created: '2025-05-06', agent: 'Jenny L.' },
  { id: 'TK-1007', subject: 'Export feature broken in reports',        text: 'The CSV export button in the Reports section does nothing when clicked. This is blocking our end-of-month reporting.', category: 'Technical Issue', priority: 'High',   sentiment: 'Negative', confidence: 0.90, status: 'Open',       created: '2025-05-05', agent: 'Mike R.' },
  { id: 'TK-1008', subject: 'Unacceptable service quality',            text: 'This is absolutely terrible. Three tickets submitted and zero response in 5 days. I am done with this service.', category: 'Complaint',        priority: 'High',   sentiment: 'Negative', confidence: 0.95, status: 'Escalated',  created: '2025-05-05', agent: 'Sarah K.' },
  { id: 'TK-1009', subject: 'How to upgrade my plan?',                 text: 'I would like to upgrade from Basic to Pro plan. Can you explain the process and pricing differences?', category: 'General Inquiry', priority: 'Low',    sentiment: 'Neutral',  confidence: 0.79, status: 'Resolved',    created: '2025-05-05', agent: 'Jenny L.' },
  { id: 'TK-1010', subject: 'API integration documentation needed',    text: 'We need better documentation for the REST API, specifically for the webhook events. Current docs are incomplete.', category: 'Feature Request', priority: 'Medium', sentiment: 'Neutral',  confidence: 0.83, status: 'Open',       created: '2025-05-04', agent: 'Mike R.' },
]

export const SAMPLE_TEXTS = [
  'I was charged twice for my subscription this month. This is unacceptable, please refund immediately.',
  'Cannot log into my account. Getting a 403 forbidden error even after password reset. Team is blocked.',
  'Hi, could you please add a bulk import feature for contacts? It would save us a lot of time.',
  'The dashboard is extremely slow since the last update. Reports take 45 seconds to load.',
  'I need a refund for my last payment. I cancelled the account 3 days before billing and was still charged.',
  'What are the business hours for telephone support? Could not find this on the website.',
  'Your service is absolutely terrible! Three days without a response is unacceptable for a paid plan.',
]

export const CATEGORY_STATS = [
  { name: 'Technical Issue', count: 142, pct: 28, color: '#2563eb' },
  { name: 'Billing',         count: 112, pct: 22, color: '#16a34a' },
  { name: 'Account Access',  count:  82, pct: 16, color: '#7c3aed' },
  { name: 'Refund Request',  count:  71, pct: 14, color: '#d97706' },
  { name: 'General Inquiry', count:  56, pct: 11, color: '#64748b' },
  { name: 'Feature Request', count:  31, pct:  6, color: '#0891b2' },
  { name: 'Complaint',       count:  16, pct:  3, color: '#dc2626' },
]

export const PRIORITY_STATS = [
  { name: 'High',   count: 189, pct: 37, color: '#dc2626' },
  { name: 'Medium', count: 204, pct: 40, color: '#d97706' },
  { name: 'Low',    count: 117, pct: 23, color: '#16a34a' },
]

export const TICKET_TREND = [
  { date: 'Apr 30', total: 38, resolved: 32 },
  { date: 'May 1',  total: 45, resolved: 38 },
  { date: 'May 2',  total: 29, resolved: 27 },
  { date: 'May 3',  total: 52, resolved: 43 },
  { date: 'May 4',  total: 61, resolved: 54 },
  { date: 'May 5',  total: 48, resolved: 44 },
  { date: 'May 6',  total: 57, resolved: 49 },
  { date: 'May 7',  total: 70, resolved: 55 },
]

export const ML_MODELS = [
  { name: 'Random Forest',       accuracy: 91.2, precision: 90.8, recall: 91.5, f1: 91.1, trainTime: '2.1s',  status: 'active'  },
  { name: 'Logistic Regression', accuracy: 87.4, precision: 86.9, recall: 87.8, f1: 87.3, trainTime: '0.6s',  status: 'trained' },
  { name: 'SVM',                 accuracy: 89.1, precision: 88.7, recall: 89.4, f1: 89.0, trainTime: '1.4s',  status: 'trained' },
  { name: 'Naive Bayes',         accuracy: 83.6, precision: 83.1, recall: 84.0, f1: 83.5, trainTime: '0.2s',  status: 'trained' },
]

export const SENTIMENT_DIST = [
  { name: 'Positive', value: 28, color: '#16a34a' },
  { name: 'Neutral',  value: 34, color: '#64748b' },
  { name: 'Negative', value: 38, color: '#dc2626' },
]

export const DASHBOARD_KPI = {
  totalTickets: 510,
  openTickets: 87,
  resolvedToday: 23,
  avgResolutionTime: '4.8h',
  modelAccuracy: 91.2,
  highPriorityOpen: 34,
}

export const CATEGORY_COLORS = {
  'Billing':         { badge: 'badge-green',  dot: '#16a34a' },
  'Technical Issue': { badge: 'badge-blue',   dot: '#2563eb' },
  'Account Access':  { badge: 'badge-purple', dot: '#7c3aed' },
  'Refund Request':  { badge: 'badge-yellow', dot: '#d97706' },
  'General Inquiry': { badge: 'badge-gray',   dot: '#64748b' },
  'Feature Request': { badge: 'badge-blue',   dot: '#0891b2' },
  'Complaint':       { badge: 'badge-red',    dot: '#dc2626' },
}

export const PRIORITY_COLORS = {
  High:   { badge: 'badge-red',    dot: '#dc2626' },
  Medium: { badge: 'badge-yellow', dot: '#d97706' },
  Low:    { badge: 'badge-green',  dot: '#16a34a' },
}

export const STATUS_COLORS = {
  Open:        'badge-blue',
  'In Progress':'badge-yellow',
  Resolved:    'badge-green',
  Escalated:   'badge-red',
}
