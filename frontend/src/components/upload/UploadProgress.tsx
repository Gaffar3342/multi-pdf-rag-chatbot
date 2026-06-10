import React from 'react'
import { CheckCircle, AlertCircle } from 'lucide-react'

interface UploadProgressProps {
  percentage: number
  filename: string
  isComplete?: boolean
  isError?: boolean
  errorMessage?: string
}

export const UploadProgress: React.FC<UploadProgressProps> = ({
  percentage,
  filename,
  isComplete = false,
  isError = false,
  errorMessage,
}) => {
  return (
    <div className='card'>
      <div className='flex items-start justify-between mb-4'>
        <div>
          <p className='text-sm font-medium text-slate-50 truncate'>{filename}</p>
          <p className='text-xs text-slate-400 mt-1'>
            {isError ? 'Upload failed' : isComplete ? 'Upload complete' : `${percentage}% uploaded`}
          </p>
        </div>

        {isComplete && <CheckCircle size={20} className='text-green-500 flex-shrink-0' />}
        {isError && <AlertCircle size={20} className='text-red-500 flex-shrink-0' />}
      </div>

      {/* Progress Bar */}
      {!isComplete && !isError && (
        <div className='w-full bg-slate-800 rounded-full h-2 overflow-hidden'>
          <div
            className='bg-gradient-to-r from-blue-500 to-blue-600 h-full transition-all duration-300 ease-out'
            style={{ width: `${percentage}%` }}
          />
        </div>
      )}

      {isError && errorMessage && (
        <p className='text-xs text-red-400 mt-3'>{errorMessage}</p>
      )}

      {isComplete && (
        <div className='w-full bg-green-500/20 rounded-full h-2' />
      )}
    </div>
  )
}
