import api, { getErrorMessage } from './api'
import type { UploadResponse } from '@/types'
import { API_ENDPOINTS } from '@/constants/api'

/* Upload API Service */
export const uploadService = {
  /**
   * Upload a PDF file
   * @param file The PDF file to upload
   * @param onProgress Callback for upload progress
   * @returns Promise with upload response
   */
  async uploadFile(
    file: File,
    onProgress?: (progress: number) => void
  ): Promise<UploadResponse> {
    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await api.post<UploadResponse>(API_ENDPOINTS.UPLOAD, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          if (progressEvent.total) {
            const percentCompleted = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            )
            onProgress?.(percentCompleted)
          }
        },
      })

      if (!response.data) {
        throw new Error('Invalid response from server')
      }

      return response.data
    } catch (error) {
      const errorMessage = getErrorMessage(error)
      throw new Error(errorMessage)
    }
  },

  /**
   * Validate file before upload
   * @param file The file to validate
   * @returns Error message if invalid, null if valid
   */
  validateFile(file: File): string | null {
    if (!file.type.includes('pdf')) {
      return 'Please upload a PDF file'
    }

    const MAX_SIZE = 50 * 1024 * 1024 // 50MB
    if (file.size > MAX_SIZE) {
      return 'File size must be less than 50MB'
    }

    return null
  },
}
