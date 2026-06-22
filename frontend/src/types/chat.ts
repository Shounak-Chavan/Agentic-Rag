export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: number
  isError?: boolean
  steps?: string[]
}

export interface ChatRequest {
  session_id: string
  message: string
}

export interface ChatResponse {
  answer: string
  steps?: string[]
}

export interface ChatSession {
  sessionId: string
  messages: Message[]
  createdAt: number
  lastActiveAt: number
}
