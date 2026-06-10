/* API Response Types */
export interface UploadResponse {
  success: boolean
  filename: string
  filepath: string
  chunks: number
  embedding_dimension: number
  stored: boolean
}

export interface ChatResponse {
  answer: string
}

export interface TestSearchResponse {
  results: string[]
}

/* Chat & Message Types */
export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export interface ChatContextType {
  messages: ChatMessage[]
  isLoading: boolean
  error: string | null
  addMessage: (message: ChatMessage) => void
  clearMessages: () => void
  setIsLoading: (loading: boolean) => void
  setError: (error: string | null) => void
}

/* Upload & File Types */
export interface UploadedFile {
  id: string
  filename: string
  filepath: string
  uploadedAt: Date
  chunks: number
  embedding_dimension: number
}

export interface UploadProgress {
  loaded: number
  total: number
  percentage: number
}

export interface UploadContextType {
  files: UploadedFile[]
  currentFile: UploadedFile | null
  uploadProgress: UploadProgress | null
  isUploading: boolean
  error: string | null
  addFile: (file: UploadedFile) => void
  removeFile: (id: string) => void
  setCurrentFile: (file: UploadedFile | null) => void
  setUploadProgress: (progress: UploadProgress | null) => void
  setIsUploading: (loading: boolean) => void
  setError: (error: string | null) => void
}

/* Toast Types */
export interface Toast {
  id: string
  message: string
  type: 'success' | 'error' | 'info'
  duration?: number
}

export interface ToastContextType {
  toasts: Toast[]
  showToast: (message: string, type: 'success' | 'error' | 'info', duration?: number) => void
  removeToast: (id: string) => void
}

/* UI Store Types */
export interface UIState {
  sidebarOpen: boolean
  darkMode: boolean
  toggleSidebar: () => void
  setSidebarOpen: (open: boolean) => void
  toggleDarkMode: () => void
}
