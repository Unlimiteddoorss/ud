import { AdminDashboard as AdminDashboardComponent } from '@/components/dashboard/AdminDashboard'
import { RoleBasedAccess } from '@/components/auth/RoleBasedAccess'

export default function AdminDashboardPage() {
  return (
    <RoleBasedAccess allowedRoles={['admin']}>
      <AdminDashboardComponent />
    </RoleBasedAccess>
  )
}