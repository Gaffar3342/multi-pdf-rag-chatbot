import React, { useEffect, useRef } from 'react'
import { Sparkles, MessageSquare } from 'lucide-react'
import { ChatMessage } from './ChatMessage'
import { useChat } from '@/context/ChatContext'
import { TypingAnimation } from '../common/TypingAnimation'

export const ChatList: React.FC = () => {
  const { messages, isLoading } = useChat()
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  if (messages.length === 0 && !isLoading) {
    return (
      <div className='flex-1 flex items-center justify-center p-6'>
        <div className='text-center max-w-md'>
          <div className='w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/20 flex items-center justify-center'>
            <Sparkles size={36} className='text-blue-400' />
          </div>
          <h2 className='text-2xl font-bold mb-3 tracking-tight'>Start a Conversation</h2>
          <p className='text-slate-400 leading-relaxed'>
            Upload a PDF and ask questions about its content. The AI will answer using your uploaded documents.
          </p>
          <div className='mt-8 flex items-center justify-center gap-6 text-xs text-slate-500'>
            <div className='flex items-center gap-2'>
              <MessageSquare size={14} className='text-blue-400' />
              <span>Natural language questions</span>
            </div>
            <div className='flex items-center gap-2'>
              <Sparkles size={14} className='text-purple-400' />
              <span>RAG-powered answers</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className='flex-1 overflow-y-auto p-6 pb-56 lg:pb-8 space-y-4'>
      {messages.map((message) => (
        <ChatMessage key={message.id} message={message} />
      ))}

      {isLoading && <TypingAnimation />}

      <div ref={messagesEndRef} />
    </div>
  )
}
