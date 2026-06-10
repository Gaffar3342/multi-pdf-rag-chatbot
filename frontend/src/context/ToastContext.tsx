import React, { createContext, useState, useCallback, type ReactNode } from 'react'
import type { Toast } from '@/types'
import { generateId } from '@/utils/helpers'
import { TOAST_DURATION } from '@/constants/api'
import { ToastContainer } from '@/components/common/Toast'

export interface ToastContextType {
  showToast: (message: string, type: 'success' | 'error' | 'info', duration?: number) => void
}

export const ToastContext = createContext<ToastContextType | undefined>(undefined)

export const ToastProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([])

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id))
  }, [])

  const showToast = useCallback(
    (message: string, type: 'success' | 'error' | 'info' = 'info', duration = TOAST_DURATION) => {
      const id = generateId()
      const toast: Toast = {
        id,
        message,
        type,
        duration,
      }

      setToasts((prev) => [...prev, toast])

      if (duration > 0) {
        setTimeout(() => {
          removeToast(id)
        }, duration)
      }
    },
    [removeToast]
  )

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </ToastContext.Provider>
  )
}
