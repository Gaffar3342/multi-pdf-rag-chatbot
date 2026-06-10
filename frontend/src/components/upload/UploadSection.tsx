import React, { useState } from 'react'
import { DropZone } from './DropZone'
import { UploadProgress } from './UploadProgress'
import { FileInfo } from './FileInfo'
import { useUpload } from '@/context/UploadContext'
import { useToast } from '@/hooks/useToast'
import { uploadService } from '@/services/uploadService'
import type { UploadedFile } from '@/types'
import { generateId } from '@/utils/helpers'

export const UploadSection: React.FC = () => {
  const { files, addFile, removeFile, setIsUploading, setError, setUploadProgress, isUploading } = useUpload()
  const { showToast } = useToast()
  const [uploadProgress, setLocalUploadProgress] = useState<{
    filename: string
    percentage: number
    isComplete: boolean
    isError: boolean
    errorMessage?: string
  } | null>(null)

  const handleFileSelected = async (file: File) => {
    // Validate file
    const validationError = uploadService.validateFile(file)
    if (validationError) {
      showToast(validationError, 'error')
      return
    }

    setIsUploading(true)
    setLocalUploadProgress({
      filename: file.name,
      percentage: 0,
      isComplete: false,
      isError: false,
    })

    try {
      const response = await uploadService.uploadFile(file, (progress) => {
        setLocalUploadProgress((prev) =>
          prev ? { ...prev, percentage: progress } : null
        )
        setUploadProgress({
          loaded: (progress / 100) * file.size,
          total: file.size,
          percentage: progress,
        })
      })

      // Mark as complete
      setLocalUploadProgress((prev) =>
        prev ? { ...prev, isComplete: true, percentage: 100 } : null
      )

      // Add file to context
      const uploadedFile: UploadedFile = {
        id: generateId(),
        filename: response.filename,
        filepath: response.filepath,
        uploadedAt: new Date(),
        chunks: response.chunks,
        embedding_dimension: response.embedding_dimension,
      }

      addFile(uploadedFile)
      showToast(`${file.name} uploaded successfully!`, 'success')

      // Reset after delay
      setTimeout(() => {
        setLocalUploadProgress(null)
      }, 2000)
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Upload failed'
      setLocalUploadProgress((prev) =>
        prev
          ? { ...prev, isError: true, errorMessage }
          : { filename: file.name, percentage: 0, isComplete: false, isError: true, errorMessage }
      )
      setError(errorMessage)
      showToast(errorMessage, 'error')
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className='p-6 lg:p-8 space-y-6 overflow-y-auto h-full'>
      <div>
        <h2 className='text-2xl font-bold mb-2 tracking-tight'>Upload PDFs</h2>
        <p className='text-slate-400 leading-relaxed'>
          Upload your PDF documents and ask questions about their contents.
        </p>
      </div>

      {/* Upload Area or Progress */}
      {uploadProgress && (
        <UploadProgress
          percentage={uploadProgress.percentage}
          filename={uploadProgress.filename}
          isComplete={uploadProgress.isComplete}
          isError={uploadProgress.isError}
          errorMessage={uploadProgress.errorMessage}
        />
      )}

      {!uploadProgress && <DropZone onFileSelected={handleFileSelected} isLoading={isUploading} />}

      {/* Uploaded Files */}
      {files.length > 0 && (
        <div>
          <h3 className='text-lg font-semibold mb-4'>
            Uploaded Files ({files.length})
          </h3>
          <div className='space-y-3'>
            {files.map((file) => (
              <FileInfo key={file.id} file={file} onDelete={removeFile} />
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {files.length === 0 && !uploadProgress && (
        <div className='text-center py-12'>
          <p className='text-slate-400'>No files have been uploaded yet.</p>
          <p className='text-slate-500 text-sm mt-2'>
            Upload a PDF to start asking questions.
          </p>
        </div>
      )}
    </div>
  )
}
