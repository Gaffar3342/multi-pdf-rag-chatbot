import { useContext } from 'react'
import { ToastContext } from '@/context/ToastContext'

/**
 * Hook to show toast notifications
 * Must be used within ToastProvider
 */
export const useToast = () => {
  const context = useContext(ToastContext)
  if (!context) {
    // Fallback if used outside provider - provide a no-op function
    return {
      showToast: () => console.warn('useToast must be used within ToastProvider'),
    }
  }
  return {
    showToast: context.showToast,
  }
}
