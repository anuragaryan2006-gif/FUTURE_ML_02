import { useNavigate } from 'react-router-dom'
import { Brain, Ticket, BarChart2, Upload, ArrowRight, CheckCircle, MessageSquare, Shield, Zap } from 'lucide-react'

const FEATURES = [
  { icon: Brain,    title: 'NLP Classification',      desc: 'Categorizes tickets into 7 business-critical classes using TF-IDF and N-gram models.' },
  { icon: Ticket,   title: 'Priority Prediction',     desc: 'Predicts urgency levels based on sentiment analysis and frustration heuristics.' },
  { icon: BarChart2,title: 'Operational Analytics',   desc: 'Real-time dashboard for ticket volume trends, distribution, and SLA tracking.' },
  { icon: Upload,   title: 'Dataset Management',      desc: 'Seamless CSV upload pipeline with automated data cleaning and column mapping.' },
]

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="h-16 border-b border-gray-100 px-8 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-md z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shrink-0">
            <MessageSquare size={16} className="text-white" />
          </div>
          <span className="font-bold text-gray-900 tracking-tight">SmartSupport</span>
        </div>
        <button onClick={() => navigate('/dashboard')} className="btn-primary py-2 text-sm">
          Launch Dashboard
        </button>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-8 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-bold uppercase tracking-widest mb-6 border border-indigo-100">
          <Zap size={10} /> Powered by Natural Language Processing
        </div>
        <h1 className="text-5xl font-black text-gray-900 mb-6 tracking-tight leading-tight">
          Enterprise Ticket <br />
          <span className="text-indigo-600">Classification Intelligence</span>
        </h1>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          SmartSupport uses machine learning to automatically categorize customer tickets, predict priority, and analyze sentiment — transforming raw support data into actionable operational insights.
        </p>
        <div className="flex items-center justify-center gap-4">
          <button onClick={() => navigate('/dashboard')} className="btn-primary py-3 px-8 text-base">
            Get Started <ArrowRight size={18} className="ml-2" />
          </button>
          <button onClick={() => navigate('/about')} className="btn-secondary py-3 px-8 text-base">
            Learn More
          </button>
        </div>

        {/* Mockup Preview */}
        <div className="mt-20 card p-2 bg-gray-100/50 border-gray-200 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10" />
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
            <div className="h-10 border-b border-gray-100 px-4 flex items-center gap-2 bg-gray-50">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
              </div>
              <div className="flex-1 text-center text-[10px] text-gray-400 font-medium tracking-wide">
                smartsupport.ml/dashboard
              </div>
            </div>
            <div className="p-6 grid grid-cols-3 gap-4">
              <div className="h-32 bg-gray-50 rounded-xl border border-gray-100" />
              <div className="h-32 bg-gray-50 rounded-xl border border-gray-100" />
              <div className="h-32 bg-gray-50 rounded-xl border border-gray-100" />
              <div className="col-span-2 h-48 bg-gray-50 rounded-xl border border-gray-100" />
              <div className="h-48 bg-gray-50 rounded-xl border border-gray-100" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="bg-gray-50 border-y border-gray-100 py-24">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Core Platform Features</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              A complete end-to-end NLP pipeline designed for high-performance support environments.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f, i) => (
              <div key={i} className="card p-6 bg-white hover:border-indigo-200 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center mb-5 text-indigo-600">
                  <f.icon size={24} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="max-w-6xl mx-auto px-8 py-24">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 tracking-tight">
              A Smarter Way to <br />
              <span className="text-indigo-600">Handle Support Operations</span>
            </h2>
            <div className="space-y-6">
              {[
                { title: 'Upload Your Data', desc: 'Securely import historical ticket data in CSV or Excel formats.' },
                { title: 'Train the Classifier', desc: 'Automatically train multiple ML models and select the best performer.' },
                { title: 'Predict in Real-time', desc: 'Process incoming tickets instantly with high classification confidence.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-indigo-600 flex items-center justify-center text-white text-[10px] font-bold shrink-0 mt-1">
                    {i + 1}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">{item.title}</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 bg-indigo-600 rounded-3xl p-10 text-white relative overflow-hidden shadow-2xl">
            <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <Shield size={40} className="mb-6 opacity-80" />
            <h3 className="text-2xl font-bold mb-4">Enterprise Grade Security</h3>
            <p className="text-indigo-100 leading-relaxed mb-8">
              Designed with privacy in mind. Our classification models run locally or in secure cloud environments, ensuring customer data remains protected at all times.
            </p>
            <div className="flex gap-4">
              <div className="flex-1 text-center">
                <div className="text-2xl font-black">99.9%</div>
                <div className="text-[10px] font-bold uppercase tracking-widest opacity-60">Uptime</div>
              </div>
              <div className="flex-1 text-center border-l border-white/20">
                <div className="text-2xl font-black">SOC2</div>
                <div className="text-[10px] font-bold uppercase tracking-widest opacity-60">Compliance</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-12 px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-md bg-indigo-600 flex items-center justify-center">
              <MessageSquare size={12} className="text-white" />
            </div>
            <span className="font-bold text-gray-900 text-sm">SmartSupport</span>
          </div>
          <p className="text-xs text-gray-400">
            &copy; 2026 SmartSupport ML Platform. Built for Recruiter & Portfolio Showcases.
          </p>
          <div className="flex gap-4">
            <button className="text-xs font-semibold text-gray-500 hover:text-indigo-600 transition-colors">Documentation</button>
            <button className="text-xs font-semibold text-gray-500 hover:text-indigo-600 transition-colors">Github</button>
            <button className="text-xs font-semibold text-gray-500 hover:text-indigo-600 transition-colors">Support</button>
          </div>
        </div>
      </footer>
    </div>
  )
}
