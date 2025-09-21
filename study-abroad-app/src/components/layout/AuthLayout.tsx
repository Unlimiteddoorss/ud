import { Outlet } from 'react-router-dom'
import { ThemeToggle } from '@/components/theme/ThemeToggle'

export function AuthLayout() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <Outlet />
    </div>
  )
}