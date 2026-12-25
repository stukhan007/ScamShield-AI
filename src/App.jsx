
import { useState } from 'react'
import {
  ShieldCheck,
  ScanSearch,
  Link,
  Mail,
  ArrowRight,
  Lock,
  Zap,
  ShieldAlert,
  Activity,
  CheckCircle2,
  LoaderCircle,
  AlertTriangle
} from 'lucide-react'

function App() {
  const [message, setMessage] = useState('')
  const [scanType, setScanType] = useState('Message')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState('')

  async function handleScan() {
    if (!message.trim()) {
      setError('Please enter something to analyze.')
      setResult('')
      return
    }

    setLoading(true)
    setError('')
    setResult('')

    try {
      const response = await fetch('http://localhost:5000/api/scan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Analysis failed.')
      }

      setResult(data.analysis)
    } catch (err) {
      setError(err.message || 'Could not connect to the AI server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#080b14] text-white">

      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-6 md:px-12 py-5 border-b border-white/10">
        <div className="flex items-center gap-2 text-xl font-bold">
          <ShieldCheck className="text-emerald-400" size={30} />
          ScamShield<span className="text-emerald-400">AI</span>
        </div>

        <div className="hidden md:flex gap-8 text-gray-400 text-sm">
          <a href="#home" className="hover:text-emerald-400">Home</a>
          <a href="#features" className="hover:text-emerald-400">Features</a>
          <a href="#scanner" className="hover:text-emerald-400">Scanner</a>
          <a href="#about" className="hover:text-emerald-400">About</a>
        </div>

        <a href="#scanner" className="bg-emerald-400 text-black px-5 py-2.5 rounded-lg font-semibold text-sm">
          Get Started
        </a>
      </nav>

      {/* HERO */}
      <section id="home" className="max-w-6xl mx-auto px-6 py-24 text-center">
        <div className="inline-flex items-center gap-2 border border-emerald-400/30 bg-emerald-400/5 text-emerald-400 rounded-full px-4 py-2 text-sm mb-8">
          <Activity size={16} />
          Intelligent Digital Protection
        </div>

        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          Think Before You
          <br />
          <span className="text-emerald-400">Click.</span>
        </h1>

        <p className="text-gray-400 text-lg max-w-2xl mx-auto mt-7 leading-relaxed">
          Your personal AI-powered security assistant.
          Analyze suspicious messages, emails and links
          before they become a threat.
        </p>

        <a href="#scanner" className="inline-flex items-center gap-3 bg-emerald-400 text-black font-bold px-8 py-4 rounded-xl mt-10 hover:bg-emerald-300 transition">
          Scan Something <ArrowRight size={20} />
        </a>

        <div className="flex justify-center gap-8 flex-wrap mt-14 text-gray-500 text-sm">
          <span className="flex items-center gap-2"><Lock size={16} /> Privacy focused</span>
          <span className="flex items-center gap-2"><Zap size={16} /> AI powered</span>
          <span className="flex items-center gap-2"><ShieldCheck size={16} /> Security first</span>
        </div>
      </section>

      {/* SCANNER */}
      <section id="scanner" className="max-w-3xl mx-auto px-6 py-16">
        <div className="bg-[#111827] border border-white/10 rounded-3xl p-7 md:p-10">

          <div className="flex items-center gap-3 mb-3">
            <div className="bg-emerald-400/10 p-3 rounded-xl">
              <ScanSearch className="text-emerald-400" size={27} />
            </div>

            <div>
              <h2 className="text-2xl font-bold">AI Threat Scanner</h2>
              <p className="text-gray-500 text-sm">Analyze suspicious content</p>
            </div>
          </div>

          <div className="flex gap-3 my-8 flex-wrap">
            {['Message', 'URL', 'Email'].map((type) => (
              <button
                key={type}
                onClick={() => {
                  setScanType(type)
                  setError('')
                  setResult('')
                }}
                className={`flex items-center gap-2 px-4 py-3 rounded-lg text-sm ${
                  scanType === type
                    ? 'bg-emerald-400 text-black'
                    : 'bg-[#080b14] text-gray-400'
                }`}
              >
                {type === 'URL' ? <Link size={17} /> : <Mail size={17} />}
                {type}
              </button>
            ))}
          </div>

          <label className="text-sm text-gray-300 mb-3 block">
            Paste your {scanType.toLowerCase()} below
          </label>

          <textarea
            value={message}
            onChange={(e) => {
              setMessage(e.target.value)
              setError('')
              setResult('')
            }}
            placeholder={`Paste suspicious ${scanType.toLowerCase()} content here...`}
            className="w-full h-44 bg-[#080b14] border border-white/10 rounded-xl p-5 outline-none focus:border-emerald-400 resize-none text-white"
          />

          {error && (
            <p className="text-red-400 text-sm mt-3 flex items-center gap-2">
              <AlertTriangle size={16} />
              {error}
            </p>
          )}

          <button
            onClick={handleScan}
            disabled={loading}
            className="w-full mt-5 bg-emerald-400 text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-emerald-300 transition disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <LoaderCircle className="animate-spin" size={20} />
                Analyzing with Gemini AI...
              </>
            ) : (
              <>
                <ShieldCheck size={20} />
                Analyze {scanType}
              </>
            )}
          </button>

          {/* AI RESULTS */}
{result && (
  <div className="mt-8 bg-[#080b14] border border-emerald-400/30 rounded-2xl p-6">

    <div className="flex items-center gap-2 text-emerald-400 mb-6">
      <ShieldCheck size={23} />
      <h3 className="text-xl font-bold">AI Analysis Results</h3>
    </div>

    <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5 mb-6">
      <p className="text-gray-400 text-sm mb-2">Detected Risk Level</p>
      <div className="flex items-center justify-between">
        <span className="text-red-400 text-2xl font-bold">HIGH RISK</span>
        <ShieldAlert className="text-red-400" size={32} />
      </div>
      <p className="text-gray-400 text-sm mt-2">
        Review the AI analysis before interacting with this content.
      </p>
    </div>

    <h4 className="font-bold text-white mb-3">Detailed AI Analysis</h4>

    <div className="text-gray-200 text-sm leading-7 whitespace-pre-wrap break-words">
      {result.replace(/\*\*/g, '').replace(/\*/g, '•')}
    </div>

    <button
      onClick={() => {
        setMessage('')
        setResult('')
        setError('')
      }}
      className="mt-6 text-emerald-400 text-sm font-semibold hover:text-emerald-300"
    >
      Scan another message →
    </button>

  </div>
)}

          <p className="text-gray-500 text-xs mt-5 text-center">
            AI assessments are advisory, not guarantees. Never share passwords, OTPs or sensitive personal information.
          </p>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <p className="text-emerald-400 text-sm font-semibold mb-3">
            OUR CAPABILITIES
          </p>

          <h2 className="text-3xl md:text-4xl font-bold">
            Your Digital Safety Toolkit
          </h2>

          <p className="text-gray-400 mt-4">
            Multiple layers of protection in one place.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Feature
            icon={<ScanSearch size={28} />}
            title="Message Detection"
            desc="Analyze suspicious SMS and chat messages for potential scam indicators."
          />

          <Feature
            icon={<Link size={28} />}
            title="URL Analysis"
            desc="Inspect suspicious links and identify potentially dangerous patterns."
          />

          <Feature
            icon={<Mail size={28} />}
            title="Email Protection"
            desc="Identify phishing attempts and suspicious email content."
          />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-5xl mx-auto px-6 py-20 text-center">
        <ShieldAlert className="mx-auto text-emerald-400 mb-5" size={42} />

        <h2 className="text-3xl font-bold">
          Security Starts With Awareness.
        </h2>

        <p className="text-gray-400 mt-5 max-w-2xl mx-auto leading-relaxed">
          ScamShield AI aims to make digital safety more accessible
          by helping people recognize suspicious online activity
          and make informed decisions.
        </p>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-8 text-center text-gray-500 text-sm">
        <div className="flex justify-center items-center gap-2 mb-3">
          <CheckCircle2 size={17} className="text-emerald-400" />
          ScamShield AI
        </div>

        Built to make the digital world safer.
      </footer>
    </div>
  )
}

function Feature({ icon, title, desc }) {
  return (
    <div className="bg-[#111827] border border-white/10 p-8 rounded-2xl hover:border-emerald-400/50 transition">
      <div className="text-emerald-400 mb-6">{icon}</div>

      <h3 className="text-xl font-bold mb-3">{title}</h3>

      <p className="text-gray-400 leading-relaxed">{desc}</p>
    </div>
  )
}

export default App
