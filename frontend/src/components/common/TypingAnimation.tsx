import React from 'react'
import { Bot } from 'lucide-react'

export const TypingAnimation: React.FC = () => {
  return (
    <div className='flex gap-3 mb-4'>
      <div className='w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0'>
        <Bot size={16} className='text-white' />
      </div>
      <div className='message-bubble message-ai flex items-center gap-3 px-5 py-4'>
        <div className='flex items-center gap-1.5'>
          <div className='w-2 h-2 bg-blue-400 rounded-full animate-typing' />
          <div className='w-2 h-2 bg-indigo-400 rounded-full animate-typing' style={{ animationDelay: '0.2s' }} />
          <div className='w-2 h-2 bg-purple-400 rounded-full animate-typing' style={{ animationDelay: '0.4s' }} />
        </div>
        <p className='text-xs text-slate-400'>Thinking...</p>
      </div>
    </div>
  )
}
