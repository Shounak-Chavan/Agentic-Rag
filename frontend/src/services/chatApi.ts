import axios from 'axios'
import type { ChatRequest, ChatResponse } from '../types/chat'

const api = axios.create({
  baseURL: '/',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 60000,
})

export const sendMessage = async (
  session_id: string,
  message: string
): Promise<ChatResponse> => {
  const payload: ChatRequest = { session_id, message }
  const { data } = await api.post<ChatResponse>('/chat', payload)
  return data
}

export default api
