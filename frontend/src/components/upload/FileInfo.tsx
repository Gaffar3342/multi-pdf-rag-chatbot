import React from 'react'
import { FileText, Trash2 } from 'lucide-react'
import type { UploadedFile } from '@/types'
import { formatDate } from '@/utils/helpers'

interface FileInfoProps {
  file: UploadedFile
  onDelete?: (id: string) => void
}

export const FileInfo: React.FC<FileInfoProps> = ({ file, onDelete }) => {
  return (
    <div className='card-hover'>
      <div className='flex items-start justify-between'>
        <div className='flex items-start gap-3 flex-1'>
          <div className='p-2 rounded-lg bg-blue-500/20 mt-1'>
            <FileText size={18} className='text-blue-400' />
          </div>

          <div className='flex-1 min-w-0'>
            <h3 className='text-sm font-medium text-slate-50 truncate'>{file.filename}</h3>

            <div className='grid grid-cols-2 gap-3 mt-3 text-xs'>
              <div>
                <p className='text-slate-500'>Uploaded</p>
                <p className='text-slate-300 mt-1'>{formatDate(file.uploadedAt)}</p>
              </div>
              <div>
                <p className='text-slate-500'>Chunks</p>
                <p className='text-slate-300 mt-1'>{file.chunks}</p>
              </div>
              <div>
                <p className='text-slate-500'>Embedding Dim</p>
                <p className='text-slate-300 mt-1'>{file.embedding_dimension}</p>
              </div>
              <div>
                <p className='text-slate-500'>Status</p>
                <p className='text-green-400 mt-1'>✓ Indexed</p>
              </div>
            </div>
          </div>
        </div>

        {onDelete && (
          <button
            onClick={() => onDelete(file.id)}
            className='p-2 rounded-lg hover:bg-slate-800 transition-colors text-slate-400 hover:text-red-400 ml-2'
            title='Delete file'
          >
            <Trash2 size={16} />
          </button>
        )}
      </div>
    </div>
  )
}
