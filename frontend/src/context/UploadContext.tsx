import React, { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { UploadedFile, UploadProgress, UploadContextType } from '@/types'

const UploadContext = createContext<UploadContextType | undefined>(undefined)

export const UploadProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [files, setFiles] = useState<UploadedFile[]>(() => {
    // Load files from localStorage on mount
    try {
      const saved = localStorage.getItem('uploadedFiles')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })
  const [currentFile, setCurrentFile] = useState<UploadedFile | null>(null)
  const [uploadProgress, setUploadProgress] = useState<UploadProgress | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Save files to localStorage whenever they change
  React.useEffect(() => {
    localStorage.setItem('uploadedFiles', JSON.stringify(files))
  }, [files])

  const addFile = useCallback((file: UploadedFile) => {
    setFiles((prev) => [file, ...prev])
    setCurrentFile(file)
    setError(null)
  }, [])

  const removeFile = useCallback((id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id))
    if (currentFile?.id === id) {
      setCurrentFile(null)
    }
  }, [currentFile])

  const value: UploadContextType = {
    files,
    currentFile,
    uploadProgress,
    isUploading,
    error,
    addFile,
    removeFile,
    setCurrentFile,
    setUploadProgress,
    setIsUploading,
    setError,
  }

  return <UploadContext.Provider value={value}>{children}</UploadContext.Provider>
}

export const useUpload = (): UploadContextType => {
  const context = useContext(UploadContext)
  if (!context) {
    throw new Error('useUpload must be used within UploadProvider')
  }
  return context
}
