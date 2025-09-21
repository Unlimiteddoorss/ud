import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { DashboardHeader } from '@/components/dashboard/DashboardHeader'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { AdminSidebar } from '@/components/dashboard/AdminSidebar'
import { usePermissions } from '@/hooks/usePermissions'

export function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { isAdmin } = usePermissions()

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen)
  const closeSidebar = () => setSidebarOpen(false)

  const SidebarComponent = isAdmin ? AdminSidebar : Sidebar

  return (
    <div className="flex h-screen overflow-hidden">
      <SidebarComponent isOpen={sidebarOpen} onClose={closeSidebar} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader onMenuClick={toggleSidebar} />
        
        <main className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900">
          <div className="container py-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}