import React, { useState } from 'react'
import { Upload, FileText } from 'lucide-react'
import { cn } from '@/utils/cn'

interface DropZoneProps {
  onFileSelected: (file: File) => void
  isLoading?: boolean
}

export const DropZone: React.FC<DropZoneProps> = ({ onFileSelected, isLoading = false }) => {
  const [isDragActive, setIsDragActive] = useState(false)
  const fileInputRef = React.useRef<HTMLInputElement>(null)

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true)
    } else if (e.type === 'dragleave') {
      setIsDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragActive(false)

    const files = e.dataTransfer.files
    if (files && files.length > 0) {
      const file = files[0]
      if (file.type.includes('pdf')) {
        onFileSelected(file)
      }
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileSelected(e.target.files[0])
    }
  }

  return (
    <div
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      className={cn(
        'relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 cursor-pointer overflow-hidden group',
        isDragActive
          ? 'border-blue-400 bg-blue-500/10 scale-[1.01]'
          : 'border-slate-700/80 bg-slate-900/30 hover:border-slate-500 hover:bg-slate-800/30'
      )}
      onClick={() => fileInputRef.current?.click()}
    >
      <div className='absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none' />

      <input
        ref={fileInputRef}
        type='file'
        accept='.pdf'
        onChange={handleChange}
        className='hidden'
        disabled={isLoading}
      />

      <div className='relative flex flex-col items-center gap-5'>
        <div
          className={cn(
            'p-5 rounded-2xl transition-all duration-300',
            isDragActive
              ? 'bg-blue-500/20 shadow-lg shadow-blue-500/20'
              : 'bg-slate-800/60 group-hover:bg-slate-800'
          )}
        >
          {isDragActive ? (
            <FileText size={36} className='text-blue-400' />
          ) : (
            <Upload size={36} className='text-slate-400 group-hover:text-blue-400 transition-colors' />
          )}
        </div>

        <div>
          <p className='text-lg font-semibold text-slate-50'>
            {isDragActive ? 'Drop the PDF here' : 'Drag and drop your PDF'}
          </p>
          <p className='text-sm text-slate-400 mt-2'>or click to select a file</p>
          <p className='text-xs text-slate-500 mt-4 px-4 py-1.5 rounded-full bg-slate-800/50 inline-block'>
            Maximum file size: 50 MB
          </p>
        </div>

        {!isLoading && (
          <button
            onClick={(e) => {
              e.stopPropagation()
              fileInputRef.current?.click()
            }}
            className='btn-primary mt-2'
          >
            Select File
          </button>
        )}

        {isLoading && (
          <div className='mt-2 flex flex-col items-center gap-3'>
            <div className='animate-spin-slow'>
              <div className='w-8 h-8 rounded-full border-2 border-slate-700 border-t-blue-500' />
            </div>
            <p className='text-sm text-slate-400'>Processing...</p>
          </div>
        )}
      </div>
    </div>
  )
}
