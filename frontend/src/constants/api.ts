/* API Configuration */
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

export const API_ENDPOINTS = {
  UPLOAD: '/documents/upload',
  CHAT: '/chat',
  TEST_SEARCH: '/test-search',
} as const

/* App Configuration */
export const APP_NAME = 'Multi PDF RAG Chatbot'
export const APP_DESCRIPTION = 'Ask questions about your uploaded PDFs'

/* Upload Configuration */
export const MAX_FILE_SIZE = 50 * 1024 * 1024 // 50MB
export const ALLOWED_FILE_TYPES = ['application/pdf']
export const MAX_FILES = 10

/* Chat Configuration */
export const MESSAGE_CHUNK_SIZE = 500
export const CHAT_INPUT_PLACEHOLDER = 'Ask a question about your PDFs...'
export const EMPTY_STATE_MESSAGE = 'No PDFs uploaded yet. Upload one to get started!'

/* Toast Configuration */
export const TOAST_DURATION = 3000
export const TOAST_POSITION = 'bottom-right'

/* Animation Configuration */
export const ANIMATION_DURATION = 300
