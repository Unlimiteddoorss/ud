import { useAuth } from '@/hooks/useAuth'
import type { Database } from '@/integrations/supabase/types'

type UserRole = Database['public']['Tables']['profiles']['Row']['role']

type Permission = 
  | 'view_all_applications'
  | 'manage_applications'
  | 'view_all_students'
  | 'manage_students'
  | 'view_all_universities'
  | 'manage_universities'
  | 'view_all_programs'
  | 'manage_programs'
  | 'view_all_agents'
  | 'manage_agents'
  | 'view_reports'
  | 'manage_system'
  | 'submit_application'
  | 'view_own_applications'
  | 'message_support'
  | 'view_assigned_students'
  | 'review_applications'

const rolePermissions: Record<UserRole, Permission[]> = {
  admin: [
    'view_all_applications',
    'manage_applications',
    'view_all_students',
    'manage_students',
    'view_all_universities',
    'manage_universities',
    'view_all_programs',
    'manage_programs',
    'view_all_agents',
    'manage_agents',
    'view_reports',
    'manage_system',
    'message_support',
  ],
  agent: [
    'view_assigned_students',
    'review_applications',
    'message_support',
    'view_all_universities',
    'view_all_programs',
  ],
  student: [
    'submit_application',
    'view_own_applications',
    'message_support',
    'view_all_universities',
    'view_all_programs',
  ],
}

export function usePermissions() {
  const { profile } = useAuth()

  const hasPermission = (permission: Permission): boolean => {
    if (!profile) return false
    return rolePermissions[profile.role]?.includes(permission) || false
  }

  const hasAnyPermission = (permissions: Permission[]): boolean => {
    return permissions.some(permission => hasPermission(permission))
  }

  const hasAllPermissions = (permissions: Permission[]): boolean => {
    return permissions.every(permission => hasPermission(permission))
  }

  const isAdmin = profile?.role === 'admin'
  const isAgent = profile?.role === 'agent'
  const isStudent = profile?.role === 'student'

  return {
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
    isAdmin,
    isAgent,
    isStudent,
    userRole: profile?.role,
  }
}