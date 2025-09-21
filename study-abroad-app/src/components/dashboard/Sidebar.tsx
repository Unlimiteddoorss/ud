import { Link, useLocation } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { Logo } from '@/components/shared/Logo'
import { 
  Home, 
  GraduationCap, 
  FileText, 
  MessageSquare,
  Settings,
  X
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { usePermissions } from '@/hooks/usePermissions'

interface SidebarProps {
  isOpen?: boolean
  onClose?: () => void
}

export function Sidebar({ isOpen = true, onClose }: SidebarProps) {
  const location = useLocation()
  const { isStudent, isAgent, isAdmin } = usePermissions()

  const studentLinks = [
    {
      title: 'الرئيسية',
      href: '/dashboard',
      icon: Home,
    },
    {
      title: 'تقديم طلب',
      href: '/student-application',
      icon: FileText,
    },
    {
      title: 'طلباتي',
      href: '/my-applications',
      icon: GraduationCap,
    },
    {
      title: 'الرسائل',
      href: '/messages',
      icon: MessageSquare,
    },
  ]

  const agentLinks = [
    {
      title: 'الرئيسية',
      href: '/dashboard',
      icon: Home,
    },
    {
      title: 'الطلاب',
      href: '/agent/students',
      icon: GraduationCap,
    },
    {
      title: 'الطلبات',
      href: '/agent/applications',
      icon: FileText,
    },
    {
      title: 'الرسائل',
      href: '/messages',
      icon: MessageSquare,
    },
  ]

  const adminLinks = [
    {
      title: 'الرئيسية',
      href: '/dashboard',
      icon: Home,
    },
    {
      title: 'إدارة الطلاب',
      href: '/admin/students',
      icon: GraduationCap,
    },
    {
      title: 'إدارة الطلبات',
      href: '/admin/applications',
      icon: FileText,
    },
    {
      title: 'إدارة الجامعات',
      href: '/admin/universities',
      icon: GraduationCap,
    },
    {
      title: 'إدارة الوكلاء',
      href: '/admin/agents',
      icon: Settings,
    },
  ]

  let links = studentLinks
  if (isAgent) links = agentLinks
  if (isAdmin) links = adminLinks

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 z-40 bg-black/50"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-background border-r transition-transform duration-200",
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex h-16 items-center justify-between px-4 border-b">
            <Logo showText={true} />
            {onClose && (
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={onClose}
              >
                <X className="h-5 w-5" />
              </Button>
            )}
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 px-3 py-4">
            {links.map((link) => {
              const Icon = link.icon
              const isActive = location.pathname === link.href
              
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  )}
                  onClick={onClose}
                >
                  <Icon className="h-5 w-5" />
                  {link.title}
                </Link>
              )
            })}
          </nav>

          {/* Footer */}
          <div className="border-t p-4">
            <Link
              to="/settings"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
              onClick={onClose}
            >
              <Settings className="h-5 w-5" />
              الإعدادات
            </Link>
          </div>
        </div>
      </aside>
    </>
  )
}