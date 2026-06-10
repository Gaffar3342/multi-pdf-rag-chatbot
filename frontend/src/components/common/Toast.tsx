import React, { useEffect } from 'react'
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react'
import type { Toast as ToastT } from '@/types'

interface ToastProps {
  toast: ToastT
  onRemove: (id: string) => void
}

export const Toast: React.FC<ToastProps> = ({ toast, onRemove }) => {
  useEffect(() => {
    if (toast.duration && toast.duration > 0) {
      const timer = setTimeout(() => {
        onRemove(toast.id)
      }, toast.duration)
      return () => clearTimeout(timer)
    }
  }, [toast, onRemove])

  const getIcon = () => {
    switch (toast.type) {
      case 'success':
        return <CheckCircle size={18} className='text-green-400' />
      case 'error':
        return <AlertCircle size={18} className='text-red-400' />
      case 'info':
        return <Info size={18} className='text-blue-400' />
    }
  }

  const getBgColor = () => {
    switch (toast.type) {
      case 'success':
        return 'bg-green-900/20 border-green-800'
      case 'error':
        return 'bg-red-900/20 border-red-800'
      case 'info':
        return 'bg-blue-900/20 border-blue-800'
    }
  }

  const getTextColor = () => {
    switch (toast.type) {
      case 'success':
        return 'text-green-200'
      case 'error':
        return 'text-red-200'
      case 'info':
        return 'text-blue-200'
    }
  }

  return (
    <div
      className={`flex items-start gap-3 px-4 py-3 rounded-lg border ${getBgColor()} backdrop-blur-sm animate-fade-in`}
    >
      {getIcon()}
      <p className={`flex-1 text-sm ${getTextColor()}`}>{toast.message}</p>
      <button
        onClick={() => onRemove(toast.id)}
        className='text-slate-400 hover:text-slate-200 transition-colors'
      >
        <X size={16} />
      </button>
    </div>
  )
}

interface ToastContainerProps {
  toasts: ToastT[]
  onRemove: (id: string) => void
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onRemove }) => {
  return (
    <div className='fixed bottom-4 right-4 z-50 space-y-3 max-w-sm pointer-events-none'>
      {toasts.map((toast) => (
        <div key={toast.id} className='pointer-events-auto'>
          <Toast toast={toast} onRemove={onRemove} />
        </div>
      ))}
    </div>
  )
}
