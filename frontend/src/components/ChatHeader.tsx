import { useNavigate } from 'react-router-dom'
import { Logo } from './Logo'

interface ChatHeaderProps {
  onCreateNewChat: () => void
  sessionId: string
}

export const ChatHeader = ({ onCreateNewChat, sessionId }: ChatHeaderProps) => {
  const navigate = useNavigate()

  return (
    <header className="glass" style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0.75rem 1.5rem', flexShrink: 0, zIndex: 10,
      borderBottom: '1px solid rgba(255,255,255,0.05)'
    }}>
      <button
        onClick={() => navigate('/')}
        style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', background: 'none', border: 'none', cursor: 'pointer', opacity: 1, transition: 'opacity 0.2s' }}
        onMouseOver={e => (e.currentTarget.style.opacity = '0.7')}
        onMouseOut={e => (e.currentTarget.style.opacity = '1')}
      >
        <Logo size={32} />
        <div style={{ textAlign: 'left' }}>
          <span style={{ fontWeight: 700, fontSize: '1rem', color: 'white', display: 'block', letterSpacing: '-0.01em', lineHeight: 1.2 }}>KumbhSetu</span>
          <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', display: 'block', fontWeight: 500 }}>Nashik Kumbh AI Assistant</span>
        </div>
      </button>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: '0.375rem',
          backgroundColor: '#161B22', border: '1px solid rgba(255,255,255,0.05)',
          borderRadius: '0.5rem', padding: '0.375rem 0.625rem'
        }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#34d399' }} className="animate-pulse-glow" />
          <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', fontFamily: 'JetBrains Mono, monospace' }}>
            {sessionId.slice(0, 8)}
          </span>
        </div>
        <button
          onClick={onCreateNewChat}
          style={{
            display: 'flex', alignItems: 'center', gap: '0.375rem',
            backgroundColor: '#161B22', border: '1px solid rgba(255,255,255,0.05)',
            color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem',
            borderRadius: '0.5rem', padding: '0.375rem 0.75rem',
            cursor: 'pointer', transition: 'all 0.2s'
          }}
          onMouseOver={e => { e.currentTarget.style.color = 'white'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)' }}
          onMouseOut={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)' }}
        >
          <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New chat
        </button>
      </div>
    </header>
  )
}
