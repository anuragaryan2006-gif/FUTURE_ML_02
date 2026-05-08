import { useNavigate } from 'react-router-dom'
import { Zap, GitBranch, Database, Code, Info } from 'lucide-react'

export default function About() {
  const navigate = useNavigate()

  return (
    <div className="space-y-6 animate-fade-up max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">About Project</h1>
        <div className="breadcrumb">
          <span className="link" onClick={() => navigate('/dashboard')}>Home</span>
          <span className="sep">›</span>
          <span className="cur">About Project</span>
        </div>
      </div>

      <div className="card p-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="icon-circle icon-circle-blue"><Zap size={24} /></div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Project Overview</h2>
            <p className="text-sm text-gray-400">SmartSupport Machine Learning Platform</p>
          </div>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed">
          SmartSupport Classifier is an automated ticket triage system built using modern NLP techniques. 
          The platform demonstrates a complete machine learning workflow: from raw text cleaning and feature extraction (TF-IDF) 
          to real-time classification using high-performance models like Random Forest and SVM.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {[
          { title: 'NLP Pipeline', icon: GitBranch, color: 'icon-circle-purple', desc: 'Noise removal, tokenization, and stemming steps.' },
          { title: 'Data Strategy', icon: Database, color: 'icon-circle-green', desc: 'TF-IDF vectorization with n-gram support.' },
          { title: 'Tech Stack', icon: Code, color: 'icon-circle-blue', desc: 'React 18, Vite, Tailwind CSS, Recharts.' },
        ].map((f, i) => (
          <div key={i} className="card p-6">
            <div className={`icon-circle ${f.color} mb-4`} style={{ width: 40, height: 40 }}>
              <f.icon size={18} />
            </div>
            <h3 className="font-bold text-gray-900 text-sm mb-2">{f.title}</h3>
            <p className="text-xs text-gray-500 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>

      <div className="tip-bar">
        <Info size={16} className="shrink-0" />
        <span><strong>Enterprise Ready:</strong> This project is designed for recruiter showcases and demonstrates full-stack ML integration.</span>
      </div>
    </div>
  )
}
