import { useState, useRef, type KeyboardEvent } from 'react'

interface ChatInputProps {
  onSend: (message: string) => void
  isLoading: boolean
}

export const ChatInput = ({ onSend, isLoading }: ChatInputProps) => {
  const [value, setValue] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleSend = () => {
    const trimmed = value.trim()
    if (!trimmed || isLoading) return
    onSend(trimmed)
    setValue('')
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleInput = () => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`
  }

  const canSend = value.trim() && !isLoading

  return (
    <div style={{ padding: '0 2rem 2rem 2rem', width: '100%' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <div style={{
          display: 'flex', 
          alignItems: 'flex-end', 
          gap: '0.875rem',
          backgroundColor: 'rgba(18, 23, 37, 0.75)',
          backdropFilter: 'blur(24px)',
          border: '1px solid rgba(249, 115, 22, 0.15)',
          borderRadius: '1.75rem', 
          padding: '1rem 1.5rem',
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.35)',
          transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
        onMouseOver={e => {
          e.currentTarget.style.borderColor = 'rgba(249, 115, 22, 0.3)'
          e.currentTarget.style.boxShadow = '0 10px 40px rgba(249, 115, 22, 0.08)'
        }}
        onMouseOut={e => {
          e.currentTarget.style.borderColor = 'rgba(249, 115, 22, 0.15)'
          e.currentTarget.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.35)'
        }}
        >
          <textarea
            ref={textareaRef}
            value={value}
            onChange={e => setValue(e.target.value)}
            onInput={handleInput}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            placeholder="Ask KumbhSetu about ghat events, maps, transport, or grievance centers..."
            rows={1}
            style={{
              flex: 1, 
              background: 'transparent', 
              resize: 'none',
              outline: 'none', 
              border: 'none',
              fontSize: '1.05rem', 
              color: 'white',
              lineHeight: 1.6, 
              maxHeight: '200px',
              opacity: isLoading ? 0.5 : 1,
              cursor: isLoading ? 'not-allowed' : 'text',
              fontFamily: 'inherit',
            }}
          />
          <button
            onClick={handleSend}
            disabled={!canSend}
            aria-label="Send message"
            style={{
              width: 42, 
              height: 42, 
              borderRadius: '0.95rem', 
              flexShrink: 0,
              backgroundColor: canSend ? '#F97316' : 'rgba(255,255,255,0.03)',
              color: canSend ? 'white' : 'rgba(255,255,255,0.25)',
              border: 'none', 
              cursor: canSend ? 'pointer' : 'not-allowed',
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              transition: 'all 0.2s', 
              marginBottom: '2px',
              boxShadow: canSend ? '0 4px 16px rgba(249,115,22,0.25)' : 'none'
            }}
            onMouseOver={e => {
              if (canSend) {
                e.currentTarget.style.backgroundColor = '#ea580c'
                e.currentTarget.style.transform = 'scale(1.05)'
              }
            }}
            onMouseOut={e => {
              if (canSend) {
                e.currentTarget.style.backgroundColor = '#F97316'
                e.currentTarget.style.transform = 'scale(1)'
              }
            }}
          >
            {isLoading ? (
              <svg style={{ width: 20, height: 20, color: 'currentColor', animation: 'spin 1s linear infinite' }} fill="none" viewBox="0 0 24 24">
                <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" style={{ opacity: 0.25 }} />
                <path fill="currentColor" style={{ opacity: 0.75 }} d="M4 12a8 8 0 018-8V0C5.4 0 0 5.4 0 12h4z" />
              </svg>
            ) : (
              <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ strokeWidth: 3 }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            )}
          </button>
        </div>
        <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'rgba(255,255,255,0.2)', marginTop: '0.625rem' }}>
          Enter to send · Shift + Enter for newline · KumbhSetu Assistant V2
        </p>
      </div>
    </div>
  )
}
