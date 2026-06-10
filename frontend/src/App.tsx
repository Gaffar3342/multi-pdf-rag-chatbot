import { ChatProvider } from '@/context/ChatContext'
import { UploadProvider } from '@/context/UploadContext'
import { ToastProvider } from '@/context/ToastContext'
import { AppLayout } from '@/components/layout/AppLayout'

function App() {
  return (
    <ToastProvider>
      <ChatProvider>
        <UploadProvider>
          <AppLayout />
        </UploadProvider>
      </ChatProvider>
    </ToastProvider>
  )
}

export default App
