import { useState, useEffect } from 'react'
import { useChat } from '../hooks/useChat'
import { ChatHeader } from '../components/ChatHeader'
import { ChatMessage } from '../components/ChatMessage'
import { TypingIndicator } from '../components/TypingIndicator'
import { ChatInput } from '../components/ChatInput'
import { EmptyState } from '../components/EmptyState'

export const ChatPage = () => {
  const {
    messages,
    isLoading,
    send,
    createNewChat,
    bottomRef,
    sessionId,
    chats,
    activeChatId,
    switchChat,
  } = useChat()

  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)

  // Auto-close sidebar on mobile after choosing a chat
  useEffect(() => {
    setIsMobileSidebarOpen(false)
  }, [activeChatId])

  return (
    <div style={{ display: 'flex', height: '100dvh', width: '100vw', backgroundColor: '#050816', color: 'white', overflow: 'hidden', fontFamily: "'Inter', sans-serif" }}>
      
      {/* Mobile Overlay */}
      {isMobileSidebarOpen && (
        <div 
          onClick={() => setIsMobileSidebarOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.6)',
            backdropFilter: 'blur(4px)',
            zIndex: 90
          }}
        />
      )}

      {/* Spacious Dark Glass Sidebar */}
      <aside style={{
        width: '320px',
        flexShrink: 0,
        backgroundColor: 'rgba(12, 17, 32, 0.75)',
        backdropFilter: 'blur(20px)',
        borderRight: '1px solid rgba(255,255,255,0.06)',
        display: 'flex',
        flexDirection: 'column',
        padding: '1.75rem 1.25rem',
        zIndex: 100,
        transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        position: 'relative',
        height: '100%',
        ...(window.innerWidth <= 768 ? {
          position: 'fixed',
          top: 0,
          left: 0,
          bottom: 0,
          transform: isMobileSidebarOpen ? 'translateX(0)' : 'translateX(-100%)',
          boxShadow: isMobileSidebarOpen ? '8px 0 24px rgba(0,0,0,0.5)' : 'none'
        } : {})
      }} className="chat-sidebar">
        
        {/* Brand Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2.5rem', paddingLeft: '0.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ fontWeight: 800, fontSize: '1.45rem', letterSpacing: '-0.02em', background: 'linear-gradient(135deg, #FFF 0%, rgba(255,255,255,0.7) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              KumbhSetu
            </span>
          </div>
          <span style={{ fontSize: '0.725rem', backgroundColor: 'rgba(249,115,22,0.1)', color: '#F97316', padding: '0.25rem 0.6rem', borderRadius: '9999px', fontWeight: 700, border: '1px solid rgba(249,115,22,0.15)' }}>
            Dual-Chat
          </span>
        </div>

        {/* Large New Chat Button with Glow */}
        <button
          onClick={createNewChat}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.625rem',
            background: 'linear-gradient(135deg, #F97316 0%, #DC2626 100%)',
            color: 'white',
            fontWeight: 700,
            fontSize: '1.05rem',
            padding: '1rem',
            borderRadius: '1rem',
            border: 'none',
            cursor: 'pointer',
            transition: 'transform 0.2s, box-shadow 0.2s',
            marginBottom: '2.5rem',
            boxShadow: '0 4px 20px rgba(249,115,22,0.3)'
          }}
          onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(249,115,22,0.45)' }}
          onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(249,115,22,0.3)' }}
        >
          <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ strokeWidth: 2.5 }}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          New Chat
        </button>

        {/* Chat History Header */}
        <p style={{ fontSize: '0.8rem', fontWeight: 800, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1rem', paddingLeft: '0.5rem' }}>
          Recent Activity
        </p>

        {/* Chat List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem', flex: 1, overflowY: 'auto' }}>
          {/* Current Chat Item */}
          <button
            onClick={() => switchChat(chats.currentChat.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.85rem',
              width: '100%',
              padding: '1rem',
              borderRadius: '1rem',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
              border: activeChatId === chats.currentChat.id ? '1px solid rgba(249,115,22,0.35)' : '1px solid rgba(255,255,255,0.02)',
              backgroundColor: activeChatId === chats.currentChat.id ? 'rgba(249,115,22,0.08)' : 'rgba(255,255,255,0.01)',
              color: activeChatId === chats.currentChat.id ? '#FFF' : 'rgba(255,255,255,0.6)',
              boxShadow: activeChatId === chats.currentChat.id ? '0 4px 12px rgba(249,115,22,0.05)' : 'none'
            }}
            onMouseOver={e => {
              if (activeChatId !== chats.currentChat.id) {
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.04)'
                e.currentTarget.style.color = '#FFF'
              }
            }}
            onMouseOut={e => {
              if (activeChatId !== chats.currentChat.id) {
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.01)'
                e.currentTarget.style.color = 'rgba(255,255,255,0.6)'
              }
            }}
          >
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '26px',
              height: '26px',
              borderRadius: '8px',
              backgroundColor: activeChatId === chats.currentChat.id ? 'rgba(249,115,22,0.2)' : 'rgba(255,255,255,0.05)',
              color: activeChatId === chats.currentChat.id ? '#F97316' : 'rgba(255,255,255,0.4)',
              transition: 'all 0.2s',
              flexShrink: 0
            }}>
              <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <span style={{ fontSize: '1.1rem', fontWeight: activeChatId === chats.currentChat.id ? 700 : 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {chats.currentChat.title}
            </span>
          </button>

          {/* Previous Chat Item */}
          {chats.previousChat && (
            <button
              onClick={() => switchChat(chats.previousChat!.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.85rem',
                width: '100%',
                padding: '1rem',
                borderRadius: '1rem',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                border: activeChatId === chats.previousChat.id ? '1px solid rgba(249,115,22,0.35)' : '1px solid rgba(255,255,255,0.02)',
                backgroundColor: activeChatId === chats.previousChat.id ? 'rgba(249,115,22,0.08)' : 'rgba(255,255,255,0.01)',
                color: activeChatId === chats.previousChat.id ? '#FFF' : 'rgba(255,255,255,0.6)',
                boxShadow: activeChatId === chats.previousChat.id ? '0 4px 12px rgba(249,115,22,0.05)' : 'none'
              }}
              onMouseOver={e => {
                if (activeChatId !== chats.previousChat?.id) {
                  e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.04)'
                  e.currentTarget.style.color = '#FFF'
                }
              }}
              onMouseOut={e => {
                if (activeChatId !== chats.previousChat?.id) {
                  e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.01)'
                  e.currentTarget.style.color = 'rgba(255,255,255,0.6)'
                }
              }}
            >
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '26px',
                height: '26px',
                borderRadius: '8px',
                backgroundColor: activeChatId === chats.previousChat.id ? 'rgba(249,115,22,0.2)' : 'rgba(255,255,255,0.05)',
                color: activeChatId === chats.previousChat.id ? '#F97316' : 'rgba(255,255,255,0.4)',
                transition: 'all 0.2s',
                flexShrink: 0
              }}>
                <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span style={{ fontSize: '1.1rem', fontWeight: activeChatId === chats.previousChat.id ? 700 : 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {chats.previousChat.title}
              </span>
            </button>
          )}
        </div>
      </aside>

      {/* Main Workspace */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden', position: 'relative' }}>
        
        {/* ChatHeader with Sidebar toggle for mobile */}
        <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
          {window.innerWidth <= 768 && (
            <button 
              onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
              style={{
                marginLeft: '1.25rem',
                backgroundColor: 'rgba(18,23,37,0.8)',
                border: '1px solid rgba(255,255,255,0.06)',
                color: 'white',
                padding: '0.6rem',
                borderRadius: '0.625rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 80
              }}
            >
              <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          )}
          <div style={{ flex: 1 }}>
            <ChatHeader onCreateNewChat={createNewChat} sessionId={sessionId} />
          </div>
        </div>

        {/* Message Container - Wider scroll box */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 1.25rem' }} className="custom-scrollbar">
          {messages.length === 0 ? (
            <EmptyState onSuggestion={send} />
          ) : (
            <div style={{ width: '100%', maxWidth: '960px', margin: '0 auto', paddingTop: '2rem', paddingBottom: '4rem' }}>
              {messages.map(msg => (
                <ChatMessage key={msg.id} message={msg} />
              ))}
              {isLoading && <TypingIndicator />}
              <div ref={bottomRef} style={{ height: '1rem' }} />
            </div>
          )}
        </div>

        {/* Modern Sticky Input Container */}
        <div style={{ 
          position: 'sticky', 
          bottom: 0, 
          left: 0, 
          right: 0, 
          background: 'linear-gradient(to top, #050816 60%, transparent)',
          paddingTop: '2.5rem',
          zIndex: 10
        }}>
          <ChatInput onSend={send} isLoading={isLoading} />
        </div>
      </div>
    </div>
  )
}
