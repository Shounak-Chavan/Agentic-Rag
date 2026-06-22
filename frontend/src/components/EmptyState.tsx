import { Logo } from './Logo'

const SUGGESTIONS = [
  'Where can I park during Nashik Kumbh Mela?',
  'What medical facilities are available during Kumbh?',
  'What is the significance of Nashik Kumbh Mela?',
  'Which ghats are used for the Shahi Snan?',
]

interface EmptyStateProps {
  onSuggestion: (text: string) => void
}

export const EmptyState = ({ onSuggestion }: EmptyStateProps) => (
  <div style={{
    flex: 1, display: 'flex', flexDirection: 'column',
    alignItems: 'center', justifyContent: 'center',
    padding: '3rem 1.5rem', textAlign: 'center'
  }}>
    <div className="animate-float" style={{ marginBottom: '1.5rem' }}>
      <div className="glow-orange-sm" style={{
        width: 64, height: 64, borderRadius: '1rem',
        backgroundColor: '#161B22', border: '1px solid rgba(249,115,22,0.2)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto'
      }}>
        <Logo size={36} />
      </div>
    </div>
    <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'white', marginBottom: '0.5rem' }}>
      How can I help you?
    </h2>
    <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.35)', maxWidth: '20rem', marginBottom: '2rem', lineHeight: 1.6 }}>
      Ask me anything about Nashik Kumbh Mela — schedules, ghats, facilities, routes, and more.
    </p>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.5rem', maxWidth: '38rem', width: '100%' }}>
      {SUGGESTIONS.map(s => (
        <button
          key={s}
          onClick={() => onSuggestion(s)}
          style={{
            textAlign: 'left', backgroundColor: '#161B22',
            border: '1px solid rgba(255,255,255,0.05)',
            borderRadius: '0.75rem', padding: '0.75rem 1rem',
            fontSize: '0.825rem', color: 'rgba(255,255,255,0.5)',
            cursor: 'pointer', lineHeight: 1.4, transition: 'all 0.2s'
          }}
          onMouseOver={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.85)'; e.currentTarget.style.borderColor = 'rgba(249,115,22,0.2)' }}
          onMouseOut={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)' }}
        >
          {s}
        </button>
      ))}
    </div>
  </div>
)
