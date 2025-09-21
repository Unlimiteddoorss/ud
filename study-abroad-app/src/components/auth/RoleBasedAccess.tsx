import { Navigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { Loader2 } from 'lucide-react'
import type { Database } from '@/integrations/supabase/types'

type UserRole = Database['public']['Tables']['profiles']['Row']['role']

interface RoleBasedAccessProps {
  children: React.ReactNode
  allowedRoles: UserRole[]
  redirectTo?: string
}

export function RoleBasedAccess({ 
  children, 
  allowedRoles, 
  redirectTo = '/unauthorized' 
}: RoleBasedAccessProps) {
  const { profile, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!profile || !allowedRoles.includes(profile.role)) {
    return <Navigate to={redirectTo} replace />
  }

  return <>{children}</>
}