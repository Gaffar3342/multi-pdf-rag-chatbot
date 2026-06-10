import { useState } from 'react'
import { MessageSquare, Upload } from 'lucide-react'
import { useUpload } from '@/context/UploadContext'
import { ChatSection } from '@/components/chat/ChatSection'
import { UploadSection } from '@/components/upload/UploadSection'
import { cn } from '@/utils/cn'

export const MainContent: React.FC = () => {
  const { files } = useUpload()
  const [activeTab, setActiveTab] = useState<'chat' | 'upload'>('chat')

  const tabs = [
    { id: 'chat' as const, label: 'Chat', icon: MessageSquare },
    { id: 'upload' as const, label: 'Upload', icon: Upload, badge: files.length },
  ]

  return (
    <main className='flex-1 flex flex-col overflow-hidden pt-16 lg:pt-0 h-screen'>
      <div className='flex px-4 lg:px-6 pt-4 lg:pt-5 gap-2'>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
              activeTab === tab.id
                ? 'bg-slate-800/80 text-white shadow-lg shadow-slate-900/50 border border-slate-700/50'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
            )}
          >
            <tab.icon size={16} className={activeTab === tab.id ? 'text-blue-400' : ''} />
            {tab.label}
            {tab.badge !== undefined && tab.badge > 0 && (
              <span className={cn(
                'text-xs px-1.5 py-0.5 rounded-full font-semibold',
                activeTab === tab.id ? 'bg-blue-500/20 text-blue-300' : 'bg-slate-700 text-slate-400'
              )}>
                {tab.badge}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className='flex-1 overflow-hidden mt-3 mx-2 lg:mx-4 mb-2 lg:mb-4'>
        <div className='h-full rounded-2xl glass-panel overflow-hidden'>
          {activeTab === 'chat' ? <ChatSection /> : <UploadSection />}
        </div>
      </div>
    </main>
  )
}
