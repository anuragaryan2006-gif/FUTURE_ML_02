import { create } from 'zustand'

const useAppStore = create((set, get) => ({
  // Sidebar
  sidebarCollapsed: false,
  toggleSidebar: () => set(s => ({ sidebarCollapsed: !s.sidebarCollapsed })),

  // Theme
  theme: 'dark',

  // Current page
  currentPage: 'dashboard',
  setCurrentPage: (page) => set({ currentPage: page }),

  // Notifications
  notifications: [
    { id: 1, type: 'critical', message: '3 critical tickets need immediate attention', time: '2m ago', read: false },
    { id: 2, type: 'info',     message: 'Model training completed with 94.2% accuracy', time: '15m ago', read: false },
    { id: 3, type: 'warning',  message: 'SLA breach predicted for ticket #4821',        time: '1h ago', read: true },
    { id: 4, type: 'success',  message: 'Dataset "Q1_tickets.csv" uploaded successfully', time: '2h ago', read: true },
  ],
  markNotificationRead: (id) =>
    set(s => ({ notifications: s.notifications.map(n => n.id === id ? { ...n, read: true } : n) })),
  unreadCount: () => get().notifications.filter(n => !n.read).length,

  // Analyzed tickets
  analyzedTickets: [],
  addAnalyzedTicket: (ticket) =>
    set(s => ({ analyzedTickets: [ticket, ...s.analyzedTickets].slice(0, 50) })),

  // Training state
  training: {
    isRunning: false,
    progress: 0,
    currentEpoch: 0,
    totalEpochs: 20,
    accuracy: [],
    loss: [],
    selectedModel: 'Random Forest',
    selectedFeature: 'TF-IDF',
  },
  startTraining: () => set(s => ({ training: { ...s.training, isRunning: true, progress: 0, currentEpoch: 0, accuracy: [], loss: [] } })),
  stopTraining: () => set(s => ({ training: { ...s.training, isRunning: false } })),
  updateTraining: (data) => set(s => ({ training: { ...s.training, ...data } })),

  // Dataset
  dataset: null,
  setDataset: (ds) => set({ dataset: ds }),

  // Active model
  activeModel: 'Random Forest',
  setActiveModel: (m) => set({ activeModel: m }),
}))

export default useAppStore
