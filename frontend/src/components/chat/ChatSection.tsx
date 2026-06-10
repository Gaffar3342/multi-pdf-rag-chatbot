import React from 'react'
import { ChatList } from './ChatList'
import { ChatInput } from './ChatInput'
import { useChat } from '@/context/ChatContext'
import { useToast } from '@/hooks/useToast'
import { chatService } from '@/services/chatService'
import type { ChatMessage } from '@/types'
import { generateId } from '@/utils/helpers'

export const ChatSection: React.FC = () => {
  const { addMessage, setIsLoading, isLoading } = useChat()
  const { showToast } = useToast()

  const handleSendMessage = async (question: string) => {
    // Add user message
    const userMessage: ChatMessage = {
      id: generateId(),
      role: 'user',
      content: question,
      timestamp: new Date(),
    }

    addMessage(userMessage)
    setIsLoading(true)

    try {
      // Call AI API
      const answer = await chatService.sendMessage(question)

      // Add AI response
      const aiMessage: ChatMessage = {
        id: generateId(),
        role: 'assistant',
        content: answer,
        timestamp: new Date(),
      }

      addMessage(aiMessage)
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to get response'
      showToast(errorMessage, 'error')
      console.error('Chat error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className='flex flex-col h-full relative'>
      <ChatList />
      <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
    </div>
  )
}
