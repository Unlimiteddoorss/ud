import { usePermissions } from '@/hooks/usePermissions'
import { StudentDashboard } from './StudentDashboard'
import { AgentDashboard } from './AgentDashboard'
import { AdminDashboard } from './AdminDashboard'
import { Loader2 } from 'lucide-react'

export function RoleBasedDashboard() {
  const { isStudent, isAgent, isAdmin, userRole } = usePermissions()

  if (!userRole) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (isAdmin) {
    return <AdminDashboard />
  }

  if (isAgent) {
    return <AgentDashboard />
  }

  if (isStudent) {
    return <StudentDashboard />
  }

  // Fallback - should not happen
  return (
    <div className="text-center py-12">
      <p className="text-muted-foreground">
        لم يتم تحديد دور المستخدم بشكل صحيح
      </p>
    </div>
  )
}