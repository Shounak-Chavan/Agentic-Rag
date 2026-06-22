import { useNavigate } from 'react-router-dom'
import { Logo } from '../components/Logo'

const FEATURES = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
      </svg>
    ),
    title: 'Multi-Tool Routing',
    desc: 'Queries are dynamically routed across distinct specialized systems, leveraging advanced orchestration to support simultaneous multi-tool invocation when complex questions demand it.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2 1 3 3 3h10c2 0 3-1 3-3V7c0-2-1-3-3-3H7C5 4 4 5 4 7z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6M9 8h6M9 16h4" />
      </svg>
    ),
    title: 'Kumbh RAG Tool',
    desc: 'Dense vector search paired with sparse retrieval accesses localized document pipelines to deliver contextual, high-precision insights on the Nashik Kumbh Mela.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
    title: 'Live Web Search Tool',
    desc: 'Equipped with a real-time search utility that fetches up-to-date regional current events, scheduling shifts, and general knowledge updates directly from the live web.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: 'Core LLM Tool',
    desc: 'A baseline general-intelligence fallback tool engineered to process standard linguistic prompts, conversational text, and structured contextual formatting effortlessly.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    title: 'Single-Retry Grading',
    desc: 'Output accuracy is verified by an automated answer evaluator. If a response fails validation, the system triggers exactly one optimized correction retry.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    title: 'Session Memory',
    desc: 'Conversations remain persistent across page refreshes using LangGraph MemorySaver and localized state synchronization.',
  },
]

const STACK = [
  { label: 'FastAPI', color: '#34d399', bg: 'rgba(52,211,153,0.08)', border: 'rgba(52,211,153,0.2)' },
  { label: 'LangGraph', color: '#a78bfa', bg: 'rgba(167,139,250,0.08)', border: 'rgba(167,139,250,0.2)' },
  { label: 'LangChain', color: '#c4b5fd', bg: 'rgba(196,181,253,0.08)', border: 'rgba(196,181,253,0.2)' },
  { label: 'Qdrant', color: '#f472b6', bg: 'rgba(244,114,182,0.08)', border: 'rgba(244,114,182,0.2)' },
  { label: 'Groq LLM', color: 'rgba(255,255,255,0.7)', bg: 'rgba(255,255,255,0.05)', border: 'rgba(255,255,255,0.12)' },
  { label: 'HuggingFace', color: '#fbbf24', bg: 'rgba(251,191,36,0.08)', border: 'rgba(251,191,36,0.2)' },
  { label: 'BM25', color: '#60a5fa', bg: 'rgba(96,165,250,0.08)', border: 'rgba(96,165,250,0.2)' },
  { label: 'DuckDuckGo', color: '#f87171', bg: 'rgba(248,113,113,0.08)', border: 'rgba(248,113,113,0.2)' },
  { label: 'React + Vite', color: '#22d3ee', bg: 'rgba(34,211,238,0.08)', border: 'rgba(34,211,238,0.2)' },
]

const ARCH = [
  { step: '01', title: 'Route & Select', desc: 'The ReAct coordinator maps questions to the RAG tool, Web Search tool, or the Core LLM, selecting multiple tools concurrently if necessary.' },
  { step: '02', title: 'Execute Pipeline', desc: 'Queries pull context from localized knowledge sets or live indexes based on active toolkit selections.' },
  { step: '03', title: 'Grade Response', desc: 'An answer evaluation mechanism reviews outputs for completeness, correctness, and domain alignment.' },
  { step: '04', title: 'Single Deficit Retry', desc: 'If grading criteria are unmet, the system loops back for exactly one targeted retry before concluding the turn.' },
]

export const LandingPage = () => {
  const navigate = useNavigate()

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#080B10', color: 'white', overflowX: 'hidden' }}>

      {/* Ambient glow */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 0 }}>
        <div className="animate-pulse-glow" style={{
          position: 'absolute', top: '-20%', left: '50%', transform: 'translateX(-50%)',
          width: 600, height: 600, borderRadius: '50%',
          background: 'rgba(249,115,22,0.06)', filter: 'blur(120px)'
        }} />
        <div style={{
          position: 'absolute', bottom: '-10%', right: '-10%',
          width: 400, height: 400, borderRadius: '50%',
          background: 'rgba(124,58,237,0.04)', filter: 'blur(100px)'
        }} />
      </div>

      {/* Nav */}
      <nav className="glass" style={{
        position: 'sticky', top: 0, zIndex: 50,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '1rem 2rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Logo size={28} />
          <span style={{ fontWeight: 600, fontSize: '1rem', letterSpacing: '-0.01em' }}>KumbhSetu</span>
        </div>
        <button
          onClick={() => navigate('/chat')}
          className="glow-orange-sm"
          style={{
            backgroundColor: '#F97316', color: 'white',
            fontWeight: 500, fontSize: '0.875rem',
            padding: '0.5rem 1.25rem', borderRadius: '0.5rem',
            border: 'none', cursor: 'pointer', transition: 'opacity 0.2s'
          }}
          onMouseOver={e => (e.currentTarget.style.opacity = '0.85')}
          onMouseOut={e => (e.currentTarget.style.opacity = '1')}
        >
          Start Chat
        </button>
      </nav>

      {/* Hero */}
      <section style={{
        position: 'relative', zIndex: 10,
        maxWidth: '56rem', margin: '0 auto',
        padding: '5rem 1.5rem 4rem',
        textAlign: 'center',
      }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
          background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)',
          borderRadius: '9999px', padding: '0.375rem 1rem', marginBottom: '2rem',
        }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#F97316' }} className="animate-pulse-glow" />
          <span style={{ fontSize: '0.7rem', color: '#F97316', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Agentic RAG · Nashik Kumbh Mela
          </span>
        </div>

        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700, lineHeight: 1.1, marginBottom: '1.25rem', letterSpacing: '-0.02em' }}>
          <span style={{ color: 'white' }}>Your AI guide to</span>
          <br />
          <span className="text-gradient">Kumbh Mela</span>
        </h1>

        <p style={{ fontSize: 'clamp(1rem, 2vw, 1.15rem)', color: 'rgba(255,255,255,0.55)', maxWidth: '38rem', margin: '0 auto 2.5rem', lineHeight: 1.6 }}>
          KumbhSetu orchestrates multi-tool ReAct routing across structured RAG workflows, live web search, and core LLM intelligence to supply exact information for the Nashik Kumbh Mela.
        </p>

        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={() => navigate('/chat')}
            className="glow-orange"
            style={{
              backgroundColor: '#F97316', color: 'white',
              fontWeight: 600, fontSize: '0.95rem',
              padding: '0.75rem 2rem', borderRadius: '0.75rem',
              border: 'none', cursor: 'pointer', transition: 'opacity 0.2s'
            }}
            onMouseOver={e => (e.currentTarget.style.opacity = '0.85')}
            onMouseOut={e => (e.currentTarget.style.opacity = '1')}
          >
            Start Chat →
          </button>
          <a
            href="https://github.com/Shounak-Chavan/KumbhSetu-Chatbot-Grievance"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              backgroundColor: '#161B22', color: 'rgba(255,255,255,0.7)',
              fontWeight: 500, fontSize: '0.95rem',
              padding: '0.75rem 2rem', borderRadius: '0.75rem',
              border: '1px solid rgba(255,255,255,0.1)',
              cursor: 'pointer', textDecoration: 'none', transition: 'color 0.2s'
            }}
            onMouseOver={e => (e.currentTarget.style.color = 'white')}
            onMouseOut={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')}
          >
            GitHub ↗
          </a>
        </div>
      </section>

      {/* Stack Section */}
      <section style={{ position: 'relative', zIndex: 10, maxWidth: '64rem', margin: '0 auto', padding: '4rem 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <p style={{ fontSize: '0.7rem', color: '#F97316', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 600, marginBottom: '0.5rem' }}>Stack</p>
          <h2 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', fontWeight: 700, color: 'white' }}>Built with the best</h2>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.5rem', maxWidth: '48rem', margin: '0 auto' }}>
          {STACK.map(s => (
            <span key={s.label} style={{
              background: s.bg, border: `1px solid ${s.border}`,
              color: s.color, borderRadius: '0.5rem',
              padding: '0.4rem 0.8rem', fontSize: '0.85rem', fontWeight: 500
            }}>
              {s.label}
            </span>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ position: 'relative', zIndex: 10, maxWidth: '72rem', margin: '0 auto', padding: '4rem 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <p style={{ fontSize: '0.7rem', color: '#F97316', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 600, marginBottom: '0.5rem' }}>Capabilities</p>
          <h2 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', fontWeight: 700, color: 'white' }}>Built for precision</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
          {FEATURES.map((f, i) => (
            <div
              key={f.title}
              className={`glass-card animate-fade-up animate-delay-${(i + 1) * 100}`}
              style={{ animationFillMode: 'both', padding: '1.5rem' }}
            >
              <div style={{
                width: 36, height: 36, borderRadius: '0.5rem',
                background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#F97316', marginBottom: '1rem'
              }}>
                {f.icon}
              </div>
              <h3 style={{ fontWeight: 600, color: 'white', marginBottom: '0.5rem', fontSize: '1rem' }}>{f.title}</h3>
              <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Architecture */}
      <section style={{ position: 'relative', zIndex: 10, maxWidth: '72rem', margin: '0 auto', padding: '4rem 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <p style={{ fontSize: '0.7rem', color: '#F97316', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 600, marginBottom: '0.5rem' }}>How it works</p>
          <h2 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', fontWeight: 700, color: 'white' }}>Pipeline architecture</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          {ARCH.map((a) => (
            <div key={a.step} className="glass-card" style={{ position: 'relative', padding: '1.5rem' }}>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '1.25rem', fontWeight: 700, color: 'rgba(249,115,22,0.3)', display: 'block', marginBottom: '0.75rem' }}>{a.step}</span>
              <h3 style={{ fontWeight: 600, color: 'white', marginBottom: '0.5rem', fontSize: '1rem' }}>{a.title}</h3>
              <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>{a.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ position: 'relative', zIndex: 10, maxWidth: '48rem', margin: '0 auto', padding: '4rem 1.5rem 6rem' }}>
        <div className="glass-card" style={{ textAlign: 'center', padding: '4rem 2rem', borderRadius: '1.25rem', border: '1px solid rgba(249,115,22,0.1)' }}>
          <div className="animate-float" style={{ display: 'inline-block', marginBottom: '1.5rem' }}>
            <Logo size={48} />
          </div>
          <h2 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', fontWeight: 700, color: 'white', marginBottom: '1rem' }}>
            Ready to explore Kumbh Mela?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.55)', marginBottom: '2rem', maxWidth: '28rem', margin: '0 auto 2rem', lineHeight: 1.6, fontSize: '0.95rem' }}>
            Ask about ghats, schedules, transport, accommodation, or anything about Nashik Kumbh.
          </p>
          <button
            onClick={() => navigate('/chat')}
            className="glow-orange"
            style={{
              backgroundColor: '#F97316', color: 'white',
              fontWeight: 600, fontSize: '0.95rem',
              padding: '0.75rem 2rem', borderRadius: '0.75rem',
              border: 'none', cursor: 'pointer', transition: 'opacity 0.2s'
            }}
            onMouseOver={e => (e.currentTarget.style.opacity = '0.85')}
            onMouseOut={e => (e.currentTarget.style.opacity = '1')}
          >
            Start Chat →
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ position: 'relative', zIndex: 10, borderTop: '1px solid rgba(255,255,255,0.05)', padding: '1.5rem', textAlign: 'center' }}>
        <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.3)' }}>
          Built by <span style={{ color: 'rgba(255,255,255,0.5)', fontWeight: 500 }}>Shounak Chavan</span> · KumbhSetu · Nashik Kumbh Mela AI
        </p>
      </footer>
    </div>
  )
}