import { Logo } from './Logo'

export const TypingIndicator = () => (
  <div className="animate-fade-up" style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', padding: '0.25rem 1rem' }}>
    <div style={{ flexShrink: 0, marginTop: '0.125rem' }}>
      <div style={{
        width: 28, height: 28, borderRadius: '50%',
        backgroundColor: '#161B22', border: '1px solid rgba(249,115,22,0.2)',
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}>
        <Logo size={18} />
      </div>
    </div>
    <div style={{
      backgroundColor: '#161B22', border: '1px solid rgba(255,255,255,0.05)',
      borderRadius: '1rem 1rem 1rem 0.25rem',
      padding: '0.875rem 1rem',
      display: 'flex', alignItems: 'center', gap: '0.375rem'
    }}>
      {[0, 1, 2].map(i => (
        <span
          key={i}
          className="animate-bounce-dot"
          style={{
            width: 6, height: 6, borderRadius: '50%',
            backgroundColor: 'rgba(249,115,22,0.7)',
            display: 'inline-block',
            animationDelay: `${i * 150}ms`
          }}
        />
      ))}
    </div>
  </div>
)
