import { AgentDashboard as AgentDashboardComponent } from '@/components/dashboard/AgentDashboard'
import { RoleBasedAccess } from '@/components/auth/RoleBasedAccess'

export default function AgentDashboardPage() {
  return (
    <RoleBasedAccess allowedRoles={['agent']}>
      <AgentDashboardComponent />
    </RoleBasedAccess>
  )
}