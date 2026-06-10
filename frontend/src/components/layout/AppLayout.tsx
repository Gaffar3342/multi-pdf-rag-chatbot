import { Sidebar } from './Sidebar'
import { MainContent } from './MainContent'

export const AppLayout: React.FC = () => {
  return (
    <div className='flex h-screen bg-slate-950 text-slate-50 app-mesh overflow-hidden'>
      <Sidebar />
      <MainContent />
    </div>
  )
}
