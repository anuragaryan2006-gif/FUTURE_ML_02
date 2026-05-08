// Realistic mock data for SupportMind demo

export const SAMPLE_TICKETS = [
  {
    id: 'TKT-4821',
    text: "I have been charged twice for my subscription this month! This is completely unacceptable. I want my money refunded IMMEDIATELY. I have already contacted support 3 times and nobody is helping me. If this is not resolved today I will dispute the charge with my bank and leave a 1-star review everywhere.",
    category: 'Billing Issues',
    priority: 'Critical',
    sentiment: 'Highly Negative',
    confidence: 0.94,
    agent: 'Sarah K.',
    department: 'Billing',
    created: '2 min ago',
    status: 'Open',
  },
  {
    id: 'TKT-4820',
    text: "The login page keeps showing error 403 even with correct credentials. I've tried resetting my password twice. Our entire team is locked out and we can't access any of our project data. This is causing production delays.",
    category: 'Login & Authentication',
    priority: 'High',
    sentiment: 'Negative',
    confidence: 0.91,
    agent: 'Mike R.',
    department: 'Technical',
    created: '15 min ago',
    status: 'In Progress',
  },
  {
    id: 'TKT-4819',
    text: "Hi, I was wondering if you could add a dark mode to the mobile app? It would be really helpful especially for evening use. Love the product overall, great work!",
    category: 'Feature Requests',
    priority: 'Low',
    sentiment: 'Positive',
    confidence: 0.88,
    agent: 'Jenny L.',
    department: 'Product',
    created: '1 hr ago',
    status: 'Open',
  },
  {
    id: 'TKT-4818',
    text: "I think my account has been hacked. I see logins from locations I have never been to. Please lock my account immediately and investigate this security breach. I am very concerned about my data.",
    category: 'Security Concerns',
    priority: 'Critical',
    sentiment: 'Negative',
    confidence: 0.96,
    agent: 'Alex T.',
    department: 'Security',
    created: '32 min ago',
    status: 'Escalated',
  },
  {
    id: 'TKT-4817',
    text: "The dashboard is loading very slowly today, takes about 30 seconds to render any chart. This started happening after the update yesterday. Browser console shows several JavaScript errors.",
    category: 'Technical Problems',
    priority: 'Medium',
    sentiment: 'Neutral',
    confidence: 0.87,
    agent: 'Chris M.',
    department: 'Technical',
    created: '2 hr ago',
    status: 'In Progress',
  },
  {
    id: 'TKT-4816',
    text: "I need to update my billing address and the credit card on file. The settings page won't let me save changes, it just refreshes. How do I update my payment method?",
    category: 'Account Management',
    priority: 'Medium',
    sentiment: 'Slightly Negative',
    confidence: 0.83,
    agent: 'Dana W.',
    department: 'Account',
    created: '3 hr ago',
    status: 'Open',
  },
  {
    id: 'TKT-4815',
    text: "I cancelled my subscription last month but I'm still being billed. This is fraud! I have the cancellation confirmation email. I demand a full refund for all charges after cancellation immediately.",
    category: 'Refund Requests',
    priority: 'High',
    sentiment: 'Highly Negative',
    confidence: 0.92,
    agent: 'Sarah K.',
    department: 'Billing',
    created: '4 hr ago',
    status: 'Open',
  },
  {
    id: 'TKT-4814',
    text: "Found a bug in the export feature. When exporting more than 1000 rows to CSV the file gets corrupted. Steps: Go to Reports > Export > select date range > click CSV. Expected: valid CSV file. Actual: corrupted file that can't be opened.",
    category: 'Bug Reports',
    priority: 'High',
    sentiment: 'Neutral',
    confidence: 0.90,
    agent: 'Mike R.',
    department: 'Technical',
    created: '5 hr ago',
    status: 'In Progress',
  },
  {
    id: 'TKT-4813',
    text: "What are your business hours for phone support? I couldn't find this information on your website.",
    category: 'General Queries',
    priority: 'Low',
    sentiment: 'Neutral',
    confidence: 0.79,
    agent: 'Jenny L.',
    department: 'Support',
    created: '6 hr ago',
    status: 'Resolved',
  },
  {
    id: 'TKT-4812',
    text: "I need to upgrade from the Basic plan to the Enterprise plan for my company. We have 250 employees. Can you send me a quote and explain the onboarding process?",
    category: 'Subscription Problems',
    priority: 'Medium',
    sentiment: 'Positive',
    confidence: 0.85,
    agent: 'Alex T.',
    department: 'Sales',
    created: '8 hr ago',
    status: 'Open',
  },
]

export const SAMPLE_TICKET_TEXTS = [
  "I have been charged twice for my subscription this month! This is completely unacceptable. I want my money refunded IMMEDIATELY. I have already contacted support 3 times!",
  "The login page keeps showing error 403 even with correct credentials. Our entire team is locked out and we can't access any of our project data. This is causing production delays.",
  "I think my account may have been compromised. I see suspicious login attempts from unknown locations. Please investigate this security breach and lock my account.",
  "Hi! I was wondering if you could add a dark mode to the mobile app? Love the product overall, great work team!",
  "Found a reproducible bug in the export feature. When exporting 1000+ rows to CSV the file gets corrupted. Steps to reproduce: Reports > Export > large date range > CSV.",
  "I need to downgrade my subscription from Enterprise to Basic plan. Can you help me with that and also clarify if I get a refund for the unused days?",
  "Your server has been down for the past 2 hours and we are losing revenue every minute. This is completely unacceptable for an enterprise product. Escalating to your CEO.",
  "Could you please add bulk email import functionality? It would save our team hours of manual work every week.",
]

export const DASHBOARD_STATS = {
  totalTickets: 4821,
  openTickets: 342,
  criticalTickets: 28,
  resolvedToday: 156,
  avgResponseTime: '3.2h',
  aiAccuracy: 94.2,
  customerSatisfaction: 87.3,
  slaBreachRisk: 12,
}

export const TICKET_TREND_DATA = [
  { date: 'Apr 30', tickets: 142, resolved: 128, critical: 8  },
  { date: 'May 1',  tickets: 168, resolved: 145, critical: 12 },
  { date: 'May 2',  tickets: 134, resolved: 130, critical: 6  },
  { date: 'May 3',  tickets: 189, resolved: 162, critical: 15 },
  { date: 'May 4',  tickets: 201, resolved: 175, critical: 18 },
  { date: 'May 5',  tickets: 178, resolved: 168, critical: 10 },
  { date: 'May 6',  tickets: 156, resolved: 149, critical: 7  },
  { date: 'May 7',  tickets: 223, resolved: 180, critical: 22 },
]

export const CATEGORY_DIST_DATA = [
  { name: 'Technical Problems',    value: 28, color: '#60a5fa' },
  { name: 'Billing Issues',        value: 22, color: '#fbbf24' },
  { name: 'Login & Auth',          value: 15, color: '#a78bfa' },
  { name: 'Refund Requests',       value: 12, color: '#f87171' },
  { name: 'Account Management',    value: 10, color: '#34d399' },
  { name: 'Bug Reports',           value: 7,  color: '#e879f9' },
  { name: 'Feature Requests',      value: 4,  color: '#38bdf8' },
  { name: 'Other',                 value: 2,  color: '#94a3b8' },
]

export const PRIORITY_DIST_DATA = [
  { priority: 'Critical', count: 28,  color: '#ef4444' },
  { priority: 'High',     count: 94,  color: '#f59e0b' },
  { priority: 'Medium',   count: 163, color: '#6366f1' },
  { priority: 'Low',      count: 57,  color: '#10b981' },
]

export const SENTIMENT_TREND = [
  { date: 'Apr 30', positive: 45, neutral: 32, negative: 23 },
  { date: 'May 1',  positive: 42, neutral: 30, negative: 28 },
  { date: 'May 2',  positive: 50, neutral: 28, negative: 22 },
  { date: 'May 3',  positive: 38, neutral: 29, negative: 33 },
  { date: 'May 4',  positive: 35, neutral: 31, negative: 34 },
  { date: 'May 5',  positive: 48, neutral: 33, negative: 19 },
  { date: 'May 6',  positive: 52, neutral: 30, negative: 18 },
  { date: 'May 7',  positive: 44, neutral: 27, negative: 29 },
]

export const DEPARTMENT_WORKLOAD = [
  { dept: 'Technical', open: 98,  inProgress: 45, resolved: 312 },
  { dept: 'Billing',   open: 67,  inProgress: 28, resolved: 245 },
  { dept: 'Security',  open: 18,  inProgress: 12, resolved: 89  },
  { dept: 'Account',   open: 54,  inProgress: 32, resolved: 198 },
  { dept: 'Sales',     open: 41,  inProgress: 18, resolved: 156 },
  { dept: 'Product',   open: 64,  inProgress: 21, resolved: 178 },
]

export const AI_INSIGHTS = [
  { type: 'warning',  icon: '📈', title: 'Technical Issues Surge', desc: 'Technical problems increased by 34% this week vs last week. Server-related tickets dominating.' },
  { type: 'danger',   icon: '🔥', title: 'Frustration Index Rising', desc: 'Average customer frustration score is at 72/100 — up from 54 last week. Escalation risk is high.' },
  { type: 'info',     icon: '💡', title: 'Refund Spike Detected', desc: 'Refund requests are trending upward. 23 new refund tickets in the last 6 hours — billing team alert.' },
  { type: 'success',  icon: '✅', title: 'AI Accuracy Milestone', desc: 'Model achieved 94.2% classification accuracy on todays tickets. Highest score this quarter.' },
  { type: 'warning',  icon: '⚠️', title: 'SLA Breach Predicted', desc: '12 tickets are predicted to breach SLA in the next 2 hours. Auto-escalation recommended.' },
  { type: 'danger',   icon: '🛡️', title: 'Security Anomaly', desc: '5 security-related tickets detected with similar patterns — possible coordinated attack vector.' },
]

export const ACTIVITY_FEED = [
  { id: 1, action: 'Ticket TKT-4821 classified as Critical — Billing Issue',   time: '2s ago',   type: 'critical' },
  { id: 2, action: 'AI auto-routed TKT-4820 to Technical team',                time: '15s ago',  type: 'info'     },
  { id: 3, action: 'SLA breach predicted for TKT-4815',                        time: '42s ago',  type: 'warning'  },
  { id: 4, action: 'TKT-4813 resolved by Jenny L. — CSAT 5★',                 time: '2m ago',   type: 'success'  },
  { id: 5, action: 'Security anomaly detected — 3 tickets flagged',            time: '5m ago',   type: 'danger'   },
  { id: 6, action: 'Model retrained — Accuracy improved to 94.2%',             time: '12m ago',  type: 'success'  },
  { id: 7, action: 'TKT-4818 escalated to Security team',                      time: '18m ago',  type: 'warning'  },
  { id: 8, action: 'Batch of 47 tickets auto-classified with 91% confidence',  time: '25m ago',  type: 'info'     },
  { id: 9, action: 'TKT-4812 routed to Sales (Enterprise inquiry)',            time: '33m ago',  type: 'info'     },
  { id: 10,action: 'Daily summary report generated and emailed to admins',     time: '1h ago',   type: 'success'  },
]

export const ML_MODELS = [
  { name: 'Random Forest',      accuracy: 94.2, precision: 93.8, recall: 94.5, f1: 94.1, training: '2.4s',  status: 'active'   },
  { name: 'XGBoost',           accuracy: 93.7, precision: 93.1, recall: 94.2, f1: 93.6, training: '3.1s',  status: 'trained'  },
  { name: 'SVM',               accuracy: 92.1, precision: 91.8, recall: 92.4, f1: 92.1, training: '1.8s',  status: 'trained'  },
  { name: 'Logistic Regression',accuracy: 89.4, precision: 88.9, recall: 89.8, f1: 89.3, training: '0.8s',  status: 'trained'  },
  { name: 'Naive Bayes',       accuracy: 86.2, precision: 85.7, recall: 86.6, f1: 86.1, training: '0.3s',  status: 'trained'  },
  { name: 'LightGBM',         accuracy: 93.9, precision: 93.5, recall: 94.3, f1: 93.9, training: '2.8s',  status: 'trained'  },
  { name: 'DistilBERT',       accuracy: 96.8, precision: 96.4, recall: 97.1, f1: 96.7, training: '18.2m', status: 'available'},
]

export const TEAM_MEMBERS = [
  { id: 1, name: 'Sarah Kim',       role: 'Senior Support Lead', avatar: 'SK', dept: 'Billing',   tickets: 48, resolved: 41, score: 94, status: 'online'  },
  { id: 2, name: 'Mike Rodriguez',  role: 'Technical Specialist', avatar: 'MR', dept: 'Technical', tickets: 62, resolved: 54, score: 91, status: 'online'  },
  { id: 3, name: 'Jenny Liu',       role: 'Support Agent',        avatar: 'JL', dept: 'General',   tickets: 34, resolved: 32, score: 88, status: 'away'    },
  { id: 4, name: 'Alex Thompson',   role: 'Security Analyst',     avatar: 'AT', dept: 'Security',  tickets: 19, resolved: 18, score: 97, status: 'online'  },
  { id: 5, name: 'Chris Martinez',  role: 'Technical Specialist', avatar: 'CM', dept: 'Technical', tickets: 55, resolved: 47, score: 89, status: 'online'  },
  { id: 6, name: 'Dana Wilson',     role: 'Account Manager',      avatar: 'DW', dept: 'Account',   tickets: 41, resolved: 38, score: 92, status: 'offline' },
]

export const AUTO_REPLY_TEMPLATES = {
  'Billing Issues':         "Thank you for reaching out about your billing concern. I've flagged this as high priority and our billing team will review your account within 2 hours. In the meantime, please do not dispute the charge as we're investigating on our end.",
  'Technical Problems':     "Thank you for reporting this technical issue. I've created an incident report and our engineering team has been notified. Our current SLA for technical issues is 4 hours. I'll send you updates as we investigate.",
  'Login & Authentication': "I understand you're having trouble accessing your account. I've initiated an account review and will send a secure password reset link to your registered email within 15 minutes. Please check your spam folder as well.",
  'Refund Requests':        "I've received your refund request and I completely understand your frustration. I've escalated this to our billing team with high priority. Refunds typically process within 3-5 business days once approved.",
  'Security Concerns':      "This is a high-priority security alert. I've immediately locked your account to prevent unauthorized access and notified our security team. Please verify your identity via the secure link being sent to your email.",
  'Bug Reports':            "Thank you for the detailed bug report. I've logged this in our issue tracker and assigned it to our engineering team. You'll receive updates on the fix timeline. Can you share your browser version and OS for our records?",
  'Feature Requests':       "Thank you for this great suggestion! I've added it to our product roadmap feedback system and shared it with our product team. We value your input and will notify you if this feature gets scheduled for development.",
  'Subscription Problems':  "I've reviewed your subscription details. I can help you with your plan changes right away. Let me pull up your account to process this. You'll receive a confirmation email once the changes are applied.",
  'Account Management':     "I've located your account and can help you make those updates. For security purposes, I'll need to verify your identity first. I'm sending a verification code to your registered email address now.",
  'General Queries':        "Thank you for contacting SupportMind! I'm happy to help answer your question. Our support team is available Monday-Friday 9AM-6PM EST. For urgent matters, please mark your ticket as high priority.",
}
