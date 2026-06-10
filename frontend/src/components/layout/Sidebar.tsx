import { Menu, X, Settings, MessageSquare, Upload, FileText } from 'lucide-react'
import { useUIStore } from '@/store/uiStore'
import { useUpload } from '@/context/UploadContext'
import { cn } from '@/utils/cn'

export const Sidebar: React.FC = () => {
  const { sidebarOpen, toggleSidebar } = useUIStore()
  const { files } = useUpload()

  return (
    <>
      <button
        onClick={() => toggleSidebar()}
        className='lg:hidden fixed top-4 left-4 z-[60] p-2.5 rounded-xl glass-panel hover:bg-slate-800 transition-colors'
        aria-label='Toggle sidebar'
      >
        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {sidebarOpen && (
        <div
          onClick={() => toggleSidebar()}
          className='lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-30'
        />
      )}

      <div
        className={cn(
          'fixed lg:static inset-y-0 left-0 z-30 w-72 glass-panel flex flex-col transition-transform duration-300 lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className='p-6 border-b border-slate-800/60'>
          <div className='flex items-center gap-3 mb-3'>
            <div className='w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20'>
              <FileText size={20} className='text-white' />
            </div>
            <div>
              <h1 className='text-lg font-bold tracking-tight'>PDF RAG</h1>
              <p className='text-xs text-slate-400'>Multi-document AI chat</p>
            </div>
          </div>
        </div>

        <nav className='flex-1 p-4 overflow-y-auto'>
          <div className='mb-6'>
            <h2 className='text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-3 px-3'>
              Menu
            </h2>
            <ul className='space-y-1'>
              <li>
                <a
                  href='#chat'
                  className='flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-300 hover:bg-slate-800/60 hover:text-white transition-all group'
                >
                  <div className='p-1.5 rounded-lg bg-blue-500/10 group-hover:bg-blue-500/20 transition-colors'>
                    <MessageSquare size={16} className='text-blue-400' />
                  </div>
                  <span className='text-sm font-medium'>Chat</span>
                </a>
              </li>
              <li>
                <a
                  href='#uploads'
                  className='flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-300 hover:bg-slate-800/60 hover:text-white transition-all group'
                >
                  <div className='p-1.5 rounded-lg bg-emerald-500/10 group-hover:bg-emerald-500/20 transition-colors'>
                    <Upload size={16} className='text-emerald-400' />
                  </div>
                  <span className='text-sm font-medium'>Upload</span>
                  {files.length > 0 && (
                    <span className='ml-auto text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400'>
                      {files.length}
                    </span>
                  )}
                </a>
              </li>
            </ul>
          </div>

          {files.length > 0 && (
            <div>
              <h2 className='text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-3 px-3'>
                Recent Files
              </h2>
              <div className='space-y-1.5 max-h-48 overflow-y-auto'>
                {files.slice(0, 5).map((file) => (
                  <div
                    key={file.id}
                    className='px-3 py-2.5 rounded-xl bg-slate-800/40 hover:bg-slate-800/70 transition-colors cursor-pointer group border border-transparent hover:border-slate-700/50'
                    title={file.filename}
                  >
                    <div className='flex items-center gap-2'>
                      <FileText size={14} className='text-blue-400 flex-shrink-0' />
                      <p className='text-xs font-medium text-slate-300 truncate group-hover:text-slate-100'>
                        {file.filename}
                      </p>
                    </div>
                    <p className='text-[10px] text-slate-500 mt-1 ml-5'>
                      {file.chunks} chunks · indexed
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </nav>

        <div className='p-4 border-t border-slate-800/60'>
          <button className='w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:bg-slate-800/60 hover:text-slate-200 transition-all'>
            <Settings size={16} />
            <span className='text-sm font-medium'>Settings</span>
          </button>
        </div>
      </div>
    </>
  )
}
