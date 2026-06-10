import React, { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { ChatMessage, ChatContextType } from '@/types'

const ChatContext = createContext<ChatContextType | undefined>(undefined)

export const ChatProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    // Load messages from localStorage on mount
    try {
      const saved = localStorage.getItem('chatMessages')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Save messages to localStorage whenever they change
  React.useEffect(() => {
    localStorage.setItem('chatMessages', JSON.stringify(messages))
  }, [messages])

  const addMessage = useCallback((message: ChatMessage) => {
    setMessages((prev) => [...prev, message])
    setError(null)
  }, [])

  const clearMessages = useCallback(() => {
    setMessages([])
    localStorage.removeItem('chatMessages')
  }, [])

  const value: ChatContextType = {
    messages,
    isLoading,
    error,
    addMessage,
    clearMessages,
    setIsLoading,
    setError,
  }

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>
}

export const useChat = (): ChatContextType => {
  const context = useContext(ChatContext)
  if (!context) {
    throw new Error('useChat must be used within ChatProvider')
  }
  return context
}
