import { useState, useCallback } from 'react'
import { UploadCloud, Folder, Calendar, FileText, Info, CheckCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const CLEANING_OPTIONS = [
  { key: 'duplicates', label: 'Remove duplicate tickets',        default: true  },
  { key: 'missing',    label: 'Fill missing text with placeholder', default: true  },
  { key: 'balance',    label: 'Auto-balance class distribution',  default: false },
  { key: 'short',      label: 'Remove tickets with < 5 words',   default: true  },
  { key: 'html',       label: 'Strip HTML tags from text',        default: false },
]

export default function DatasetPage() {
  const navigate = useNavigate()
  const [dragging, setDragging]   = useState(false)
  const [uploading, setUploading] = useState(false)
  const [uploaded, setUploaded]   = useState(false)
  const [fileName, setFileName]   = useState('')
  const [cleaning, setCleaning]   = useState(
    Object.fromEntries(CLEANING_OPTIONS.map(o => [o.key, o.default]))
  )

  const handleFile = useCallback((f) => {
    if (!f) return
    setFileName(f.name)
    setUploading(true)
    setUploaded(false)
    setTimeout(() => { setUploading(false); setUploaded(true) }, 1500)
  }, [])

  const onDrop = (e) => {
    e.preventDefault(); setDragging(false)
    const f = e.dataTransfer?.files?.[0] || e.target?.files?.[0]
    if (f) handleFile(f)
  }

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Dataset Upload</h1>
        <div className="breadcrumb">
          <span className="link" onClick={() => navigate('/dashboard')}>Home</span>
          <span className="sep">›</span>
          <span className="cur">Dataset Upload</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card stat-card">
          <div className="icon-circle icon-circle-blue"><Folder size={22} /></div>
          <div>
            <div className="stat-label">Total Datasets</div>
            <div className="stat-value">{uploaded ? 3 : 2}</div>
            <div className="stat-sub">Uploaded</div>
          </div>
        </div>
        <div className="card stat-card">
          <div className="icon-circle icon-circle-green"><Calendar size={22} /></div>
          <div>
            <div className="stat-label">Last Updated</div>
            <div className="stat-value text-xl">May 7, 2026</div>
            <div className="stat-sub">2:30 PM</div>
          </div>
        </div>
        <div className="card stat-card">
          <div className="icon-circle icon-circle-purple"><FileText size={22} /></div>
          <div>
            <div className="stat-label">Total Tickets</div>
            <div className="stat-value">{uploaded ? '6,009' : '2,489'}</div>
            <div className="stat-sub">Across all datasets</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-5">
        <div className="col-span-3 card p-6">
          <h2 className="text-base font-semibold text-gray-900 mb-1">Upload Dataset</h2>
          <p className="text-sm text-gray-500 mb-5">Upload your support ticket dataset to train the model</p>
          <div
            onDragOver={e => { e.preventDefault(); setDragging(true) }}
            onDragLeave={() => setDragging(false)}
            onDrop={onDrop}
            onClick={() => document.getElementById('csvFile').click()}
            className={`upload-zone ${dragging ? 'dragging' : ''}`}
          >
            <input id="csvFile" type="file" accept=".csv,.xlsx,.xls" className="hidden" onChange={onDrop} />
            {uploading ? (
              <div className="text-center">
                <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="text-sm font-medium">Processing file...</p>
              </div>
            ) : uploaded ? (
              <div className="text-center">
                <CheckCircle size={40} className="text-green-500 mx-auto mb-3" />
                <p className="text-sm font-bold">{fileName}</p>
                <button onClick={e => { e.stopPropagation(); setUploaded(false) }} className="mt-2 text-xs text-indigo-600 underline">Replace</button>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <UploadCloud size={44} className={dragging ? 'text-indigo-600' : 'text-gray-300'} />
                <p className="text-sm font-semibold text-gray-700 mt-4">Drag and drop your file here</p>
                <button className="btn-primary mt-4 py-2" onClick={e => e.stopPropagation()}>Browse Files</button>
              </div>
            )}
          </div>
        </div>

        <div className="col-span-2 card p-6">
          <h2 className="text-base font-semibold text-gray-900 mb-5">Cleaning Options</h2>
          <div className="space-y-4">
            {CLEANING_OPTIONS.map(opt => (
              <label key={opt.key} className="flex items-center gap-3 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={cleaning[opt.key]} 
                  onChange={() => setCleaning(p => ({ ...p, [opt.key]: !p[opt.key] }))}
                  className="w-4 h-4"
                />
                <span className="text-sm text-gray-700">{opt.label}</span>
              </label>
            ))}
          </div>
          {uploaded && <button className="btn-primary w-full mt-8">Apply & Prepare Data</button>}
        </div>
      </div>

      <div className="tip-bar">
        <Info size={16} className="shrink-0" />
        <span><strong>Tip:</strong> Clean data leads to higher classification accuracy. Remove duplicates before training.</span>
      </div>
    </div>
  )
}
