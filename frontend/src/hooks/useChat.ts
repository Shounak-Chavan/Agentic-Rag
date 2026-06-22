import { useState, useCallback, useRef, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { sendMessage } from '../services/chatApi'
import type { Message } from '../types/chat'

export interface ChatMetadata {
  id: string
  title: string
}

export interface ChatState {
  currentChat: ChatMetadata
  previousChat: ChatMetadata | null
}

const CHATS_KEY = 'kumbhsetu_chats'
const ACTIVE_CHAT_KEY = 'kumbhsetu_active_chat_id'
const MESSAGES_PREFIX = 'kumbhsetu_messages_'

// Helper to load chat metadata list from localStorage
const loadChats = (): ChatState => {
  try {
    const raw = localStorage.getItem(CHATS_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (parsed && parsed.currentChat && parsed.currentChat.id) {
        return {
          currentChat: parsed.currentChat,
          previousChat: parsed.previousChat || null,
        }
      }
    }
  } catch {
    // ignore
  }

  // Initial state
  const initialCurrentChat: ChatMetadata = {
    id: uuidv4(),
    title: 'Current Chat',
  }
  const initialState = {
    currentChat: initialCurrentChat,
    previousChat: null,
  }
  localStorage.setItem(CHATS_KEY, JSON.stringify(initialState))
  return initialState
}

// Helper to load active chat selection from localStorage
const loadActiveChatId = (initialCurrentId: string): string => {
  try {
    const activeId = localStorage.getItem(ACTIVE_CHAT_KEY)
    if (activeId) {
      return activeId
    }
  } catch {
    // ignore
  }
  localStorage.setItem(ACTIVE_CHAT_KEY, initialCurrentId)
  return initialCurrentId
}

// Helper to load messages for a specific chat ID
const loadMessagesForChat = (chatId: string): Message[] => {
  try {
    const raw = localStorage.getItem(`${MESSAGES_PREFIX}${chatId}`)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) {
        return parsed
      }
    }
  } catch {
    // ignore
  }
  return []
}

// Helper to save messages for a specific chat ID
const saveMessagesForChat = (chatId: string, messages: Message[]) => {
  try {
    localStorage.setItem(`${MESSAGES_PREFIX}${chatId}`, JSON.stringify(messages))
  } catch {
    // ignore
  }
}

// Helper to delete messages of a specific chat ID permanently
const deleteMessagesForChat = (chatId: string) => {
  try {
    localStorage.removeItem(`${MESSAGES_PREFIX}${chatId}`)
  } catch {
    // ignore
  }
}

export const useChat = () => {
  const [chats, setChats] = useState<ChatState>(loadChats)
  const [activeChatId, setActiveChatId] = useState<string>(() =>
    loadActiveChatId(loadChats().currentChat.id)
  )
  const [messages, setMessages] = useState<Message[]>(() =>
    loadMessagesForChat(loadActiveChatId(loadChats().currentChat.id))
  )
  const [isLoading, setIsLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  // Sync activeChatId changes to load corresponding messages
  useEffect(() => {
    setMessages(loadMessagesForChat(activeChatId))
    try {
      localStorage.setItem(ACTIVE_CHAT_KEY, activeChatId)
    } catch {
      // ignore
    }
  }, [activeChatId])

  // Sync messages changes to localStorage
  useEffect(() => {
    saveMessagesForChat(activeChatId, messages)
  }, [messages, activeChatId])

  // Scroll to bottom when messages or loading state changes
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  const addMessage = useCallback((msg: Omit<Message, 'id' | 'timestamp'>) => {
    const newMsg: Message = {
      ...msg,
      id: uuidv4(),
      timestamp: Date.now(),
    }
    setMessages(prev => [...prev, newMsg])
    return newMsg
  }, [])

  const send = useCallback(
    async (content: string) => {
      if (!content.trim() || isLoading) return

      addMessage({ role: 'user', content: content.trim() })
      setIsLoading(true)

      try {
        const response = await sendMessage(activeChatId, content.trim())
        addMessage({ role: 'assistant', content: response.answer, steps: response.steps })
      } catch {
        addMessage({
          role: 'assistant',
          content: 'Something went wrong. Please check your connection and try again.',
          isError: true,
        })
      } finally {
        setIsLoading(false)
      }
    },
    [activeChatId, isLoading, addMessage]
  )

  const switchChat = useCallback((chatId: string) => {
    setActiveChatId(chatId)
  }, [])

  const createNewChat = useCallback(() => {
    setChats(prev => {
      // Delete the previous previousChat permanently if it exists
      if (prev.previousChat) {
        deleteMessagesForChat(prev.previousChat.id)
      }

      // Rotate currentChat to previousChat, and create a new currentChat
      const rotatedState: ChatState = {
        currentChat: {
          id: uuidv4(),
          title: 'Current Chat',
        },
        previousChat: {
          id: prev.currentChat.id,
          title: 'Previous Chat',
        },
      }

      // Persist to localStorage
      try {
        localStorage.setItem(CHATS_KEY, JSON.stringify(rotatedState))
      } catch {
        // ignore
      }

      // Update active chat selection
      setActiveChatId(rotatedState.currentChat.id)

      return rotatedState
    })
  }, [])

  return {
    messages,
    isLoading,
    send,
    createNewChat,
    bottomRef,
    sessionId: activeChatId,
    chats,
    activeChatId,
    switchChat,
  }
}
