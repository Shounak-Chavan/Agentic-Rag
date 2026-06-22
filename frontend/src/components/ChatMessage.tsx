import { useState } from 'react'
import { Logo } from './Logo'
import type { Message } from '../types/chat'

interface ChatMessageProps {
  message: Message
}

const formatTime = (ts: number) =>
  new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

export const ChatMessage = ({ message }: ChatMessageProps) => {
  const isUser = message.role === 'user'
  const [isExpanded, setIsExpanded] = useState(false)
  const hasSteps = message.steps && message.steps.length > 0

  if (isUser) {
    return (
      <div className="animate-fade-up" style={{ display: 'flex', justifyContent: 'flex-end', padding: '0.5rem 0', marginBottom: '1.25rem' }}>
        <div style={{ maxWidth: '700px', width: '100%' }}>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <div style={{
              backgroundColor: '#F97316', 
              color: 'white',
              borderRadius: '1.5rem 1.5rem 0.35rem 1.5rem',
              padding: '1.1rem 1.5rem', 
              fontSize: '18.5px', 
              lineHeight: 1.65,
              fontWeight: 500,
              boxShadow: '0 6px 20px rgba(249,115,22,0.15)',
              display: 'inline-block',
              textAlign: 'left'
            }}>
              {message.content}
            </div>
          </div>
          <p style={{ textAlign: 'right', fontSize: '0.75rem', color: 'rgba(255,255,255,0.25)', marginTop: '0.45rem', paddingRight: '0.5rem' }}>
            {formatTime(message.timestamp)}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="animate-fade-up" style={{ display: 'flex', alignItems: 'flex-start', gap: '1.25rem', padding: '0.75rem 0', marginBottom: '1.5rem' }}>
      {/* Bot Avatar Icon */}
      <div style={{ flexShrink: 0, marginTop: '0.25rem' }}>
        <div style={{
          width: 38, 
          height: 38, 
          borderRadius: '50%',
          backgroundColor: '#121725', 
          border: '1px solid rgba(249,115,22,0.25)',
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          boxShadow: '0 4px 16px rgba(0,0,0,0.2)'
        }}>
          <Logo size={22} />
        </div>
      </div>

      <div style={{ flex: 1, maxWidth: '900px' }}>
        {/* Collapsible Glass Agent Activity Box */}
        {hasSteps && (
          <div style={{ 
            marginBottom: '1rem', 
            backgroundColor: 'rgba(18, 23, 37, 0.5)',
            border: '1px solid rgba(249, 115, 22, 0.15)',
            borderRadius: '1rem',
            padding: '0.75rem 1rem',
            boxShadow: '0 4px 12px rgba(249, 115, 22, 0.03)',
            maxWidth: '540px'
          }}>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              style={{
                background: 'none',
                border: 'none',
                color: 'rgba(255,255,255,0.7)',
                cursor: 'pointer',
                padding: 0,
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontFamily: 'inherit',
                fontSize: '0.95rem',
                fontWeight: 700,
                width: '100%',
                textAlign: 'left'
              }}
            >
              <span style={{ 
                display: 'inline-block',
                transition: 'transform 0.2s',
                transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)'
              }}>▶</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <span>🧠</span>
                <span style={{ letterSpacing: '0.02em' }}>Agent Activity</span>
              </span>
            </button>
            
            {/* Animated Expand/Collapse Trace steps */}
            {isExpanded && (
              <ul style={{ 
                listStyleType: 'none', 
                margin: '0.75rem 0 0 0', 
                paddingLeft: '0.25rem', 
                display: 'flex', 
                flexDirection: 'column', 
                gap: '0.5rem',
                fontSize: '0.9rem',
                color: 'rgba(255,255,255,0.55)'
              }}>
                {message.steps!.map((step, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ color: '#F97316', fontWeight: 900 }}>✓</span>
                    <span style={{ fontFamily: 'inherit' }}>{step}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Message Bubble Box */}
        <div style={{
          backgroundColor: message.isError ? 'rgba(127,29,29,0.3)' : 'rgba(18, 23, 37, 0.65)',
          backdropFilter: 'blur(16px)',
          border: message.isError ? '1px solid rgba(239,68,68,0.2)' : '1px solid rgba(255,255,255,0.05)',
          color: message.isError ? '#fca5a5' : 'rgba(255,255,255,0.95)',
          borderRadius: '0.35rem 1.5rem 1.5rem 1.5rem',
          padding: '1.25rem 1.65rem', 
          fontSize: '19.5px', 
          lineHeight: 1.75,
          letterSpacing: '-0.005em',
          boxShadow: '0 8px 32px rgba(0,0,0,0.2)'
        }}>
          {message.content.split('\n').map((line, i) => (
            <span key={i} style={{ display: 'block', marginBottom: line.trim() === '' ? '0.625rem' : '0' }}>
              {line}
            </span>
          ))}
        </div>

        {/* Time Stamp */}
        <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.25)', marginTop: '0.45rem', paddingLeft: '0.5rem' }}>
          {formatTime(message.timestamp)}
        </p>
      </div>
    </div>
  )
}
