import React, { useState, useRef, useEffect } from 'react'
import { Send, Sparkles } from 'lucide-react'
import { CHAT_INPUT_PLACEHOLDER } from '@/constants/api'
import { cn } from '@/utils/cn'

interface ChatInputProps {
  onSendMessage: (message: string) => void
  isLoading?: boolean
  disabled?: boolean
}

export const ChatInput: React.FC<ChatInputProps> = ({
  onSendMessage,
  isLoading = false,
  disabled = false,
}) => {
  const [input, setInput] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // Auto-grow textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 160)}px`
    }
  }, [input])

  const handleSend = () => {
    if (input.trim() && !isLoading && !disabled) {
      onSendMessage(input.trim())
      setInput('')
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto'
      }
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className='fixed bottom-0 left-0 right-0 z-50 w-screen bg-gradient-to-t from-slate-950 via-slate-900/95 to-transparent backdrop-blur-lg border-t border-emerald-900/30 shadow-2xl flex items-end justify-center'>
      {/* Animated gradient background */}
      <div className='absolute inset-0 overflow-hidden pointer-events-none'>
        <div className='absolute -top-1/2 -right-1/4 w-96 h-96 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700' />
        <div className='absolute -bottom-1/2 -left-1/4 w-96 h-96 bg-gradient-to-tr from-teal-500/10 to-emerald-500/10 rounded-full blur-3xl' />
      </div>

      <div className='w-full max-w-2xl px-3 sm:px-4 lg:px-6 py-5 lg:py-7 relative z-10'>
        {/* Premium Input Container */}
        <div className={cn(
          'relative rounded-2xl transition-all duration-300 group',
          isFocused
            ? 'ring-2 ring-emerald-500/60 shadow-2xl shadow-emerald-500/20'
            : 'ring-1 ring-emerald-500/30 shadow-xl shadow-emerald-900/20 hover:ring-emerald-500/40'
        )}>
          {/* Gradient overlays */}
          <div className='absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-500/8 via-transparent to-teal-500/8 pointer-events-none' />
          <div className='absolute inset-0 rounded-2xl bg-gradient-to-tl from-slate-800/40 to-slate-900/60 pointer-events-none' />

          {/* Animated border gradient */}
          <div className={cn(
            'absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 pointer-events-none',
            'bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-500 p-[1px]',
            isFocused && 'opacity-100'
          )}>
            <div className='absolute inset-0 rounded-2xl bg-slate-950 pointer-events-none' />
          </div>

          {/* Input wrapper */}
          <div className='relative flex items-end gap-3 p-4 lg:p-5'>
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder={CHAT_INPUT_PLACEHOLDER}
              disabled={isLoading || disabled}
              className={cn(
                'flex-1 bg-transparent text-slate-50 placeholder-slate-500 resize-none outline-none',
                'text-base lg:text-lg leading-relaxed font-medium tracking-wide',
                'max-h-40 min-h-12',
                'scrollbar-thin scrollbar-track-transparent scrollbar-thumb-emerald-700/50 hover:scrollbar-thumb-emerald-600',
                (isLoading || disabled) && 'opacity-50 cursor-not-allowed'
              )}
              rows={1}
            />

            {/* Send Button - Premium Design */}
            <button
              onClick={handleSend}
              disabled={isLoading || disabled || !input.trim()}
              className={cn(
                'flex-shrink-0 h-12 w-12 rounded-xl transition-all duration-200',
                'flex items-center justify-center',
                'relative overflow-hidden group/btn',
                input.trim() && !isLoading && !disabled
                  ? 'bg-gradient-to-br from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 shadow-xl shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-105 cursor-pointer'
                  : 'bg-slate-700/40 text-slate-600 cursor-not-allowed'
              )}
              aria-label='Send message'
            >
              {isLoading ? (
                <div className='animate-spin'>
                  <div className='w-5 h-5 rounded-full border-2 border-white border-t-transparent' />
                </div>
              ) : (
                <>
                  <Send size={20} className='text-white relative z-10 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1' />
                  {input.trim() && !isLoading && !disabled && (
                    <>
                      {/* Shimmer effect */}
                      <div className='absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-500' />
                      {/* Glow effect */}
                      <div className='absolute inset-0 rounded-xl bg-emerald-400/0 group-hover/btn:bg-emerald-400/10 transition-colors duration-300' />
                    </>
                  )}
                </>
              )}
            </button>
          </div>
        </div>

        {/* Premium Helper Text */}
        <div className={cn(
          'mt-3 flex items-center justify-center gap-2 transition-all duration-200',
          isFocused ? 'opacity-100' : 'opacity-75'
        )}>
          <Sparkles size={14} className='text-emerald-500/70' />
          <p className='text-xs font-medium text-emerald-400/80'>
            <span className='text-slate-400'>Press </span>
            <span className='text-emerald-300 font-semibold'>Enter</span>
            <span className='text-slate-400'> to send • </span>
            <span className='text-emerald-300 font-semibold'>Shift+Enter</span>
            <span className='text-slate-400'> for new line</span>
          </p>
        </div>
      </div>

      {/* Mobile padding */}
      <div className='h-4 lg:hidden' />
    </div>
  )
}
