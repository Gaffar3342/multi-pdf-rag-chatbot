import React from 'react'
import { Bot, User } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'
import type { ChatMessage as ChatMessageType } from '@/types'
import { formatDate } from '@/utils/helpers'
import { cn } from '@/utils/cn'

interface ChatMessageProps {
  message: ChatMessageType
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === 'user'

  return (
    <div className={cn('flex gap-3 mb-4', isUser ? 'justify-end' : 'justify-start')}>
      {/* Avatar */}
      {!isUser && (
        <div className='w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0 mt-1 shadow-md shadow-indigo-500/20'>
          <Bot size={16} className='text-white' />
        </div>
      )}

      {/* Message Bubble */}
      <div
        className={cn(
          'message-bubble max-w-2xl',
          isUser ? 'message-user' : 'message-ai'
        )}
      >
        {!isUser ? (
          <div className='prose-dark text-sm'>
            <ReactMarkdown
              components={{
                code({ inline, className, children, ...props }: any) {
                  const match = /language-(\w+)/.exec(className || '')
                  return !inline && match ? (
                    <SyntaxHighlighter
                      style={oneDark}
                      language={match[1]}
                      PreTag='div'
                      {...props}
                    >
                      {String(children).replace(/\n$/, '')}
                    </SyntaxHighlighter>
                  ) : (
                    <code className='bg-slate-900 px-1.5 py-0.5 rounded text-sm text-blue-400' {...props}>
                      {children}
                    </code>
                  )
                },
                pre({ children }: any) {
                  return <pre className='rounded-lg overflow-x-auto'>{children}</pre>
                },
                a({ href, children }: any) {
                  return (
                    <a href={href} className='text-blue-400 hover:underline' target='_blank' rel='noreferrer'>
                      {children}
                    </a>
                  )
                },
                ul({ children }: any) {
                  return <ul className='list-disc list-inside space-y-1 mt-2'>{children}</ul>
                },
                ol({ children }: any) {
                  return <ol className='list-decimal list-inside space-y-1 mt-2'>{children}</ol>
                },
                li({ children }: any) {
                  return <li className='text-slate-300'>{children}</li>
                },
                blockquote({ children }: any) {
                  return (
                    <blockquote className='border-l-4 border-blue-500 pl-4 italic text-slate-400 my-2'>
                      {children}
                    </blockquote>
                  )
                },
              }}
            >
              {message.content}
            </ReactMarkdown>
          </div>
        ) : (
          <p className='text-sm'>{message.content}</p>
        )}

        {/* Timestamp */}
        <p className={cn('text-xs mt-2', isUser ? 'text-blue-200' : 'text-slate-500')}>
          {formatDate(message.timestamp)}
        </p>
      </div>

      {/* User Avatar */}
      {isUser && (
        <div className='w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center flex-shrink-0 mt-1 shadow-md shadow-blue-500/20'>
          <User size={16} className='text-white' />
        </div>
      )}
    </div>
  )
}
