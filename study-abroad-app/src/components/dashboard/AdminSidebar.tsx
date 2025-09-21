import { Link, useLocation } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { Logo } from '@/components/shared/Logo'
import { 
  Home, 
  GraduationCap, 
  FileText, 
  Building2,
  Users,
  BarChart3,
  Settings,
  X,
  BookOpen,
  UserCog
} from 'lucide-react'
import { Button } from '@/components/ui/button'

interface AdminSidebarProps {
  isOpen?: boolean
  onClose?: () => void
}

export function AdminSidebar({ isOpen = true, onClose }: AdminSidebarProps) {
  const location = useLocation()

  const adminLinks = [
    {
      title: 'لوحة التحكم',
      href: '/admin/dashboard',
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
      icon: Building2,
    },
    {
      title: 'إدارة البرامج',
      href: '/admin/programs',
      icon: BookOpen,
    },
    {
      title: 'إدارة الوكلاء',
      href: '/admin/agents',
      icon: UserCog,
    },
    {
      title: 'المستخدمين',
      href: '/admin/users',
      icon: Users,
    },
    {
      title: 'التقارير',
      href: '/admin/reports',
      icon: BarChart3,
    },
    {
      title: 'الإعدادات',
      href: '/admin/settings',
      icon: Settings,
    },
  ]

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
          "fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-gray-900 dark:bg-gray-950 text-white transition-transform duration-200",
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex h-16 items-center justify-between px-4 border-b border-gray-800">
            <Logo showText={true} className="text-white" />
            {onClose && (
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden text-white hover:bg-gray-800"
                onClick={onClose}
              >
                <X className="h-5 w-5" />
              </Button>
            )}
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 px-3 py-4 overflow-y-auto">
            <p className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase">
              الإدارة
            </p>
            {adminLinks.map((link) => {
              const Icon = link.icon
              const isActive = location.pathname === link.href
              
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary text-white"
                      : "text-gray-300 hover:bg-gray-800 hover:text-white"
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
          <div className="border-t border-gray-800 p-4">
            <div className="rounded-lg bg-gray-800 p-3">
              <p className="text-xs text-gray-400">نسخة النظام</p>
              <p className="text-sm font-semibold">v1.0.0</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}