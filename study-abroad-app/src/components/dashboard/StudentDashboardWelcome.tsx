import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/button'
import { ArrowRight, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export function StudentDashboardWelcome() {
  const { profile } = useAuth()
  const navigate = useNavigate()

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'صباح الخير'
    if (hour < 18) return 'مساء الخير'
    return 'مساء الخير'
  }

  return (
    <div className="relative overflow-hidden rounded-lg bg-gradient-to-r from-primary/10 via-primary/5 to-background border">
      <div className="relative z-10 p-6 md:p-8">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <span className="text-sm font-medium text-primary">
            مرحباً بك في لوحة التحكم
          </span>
        </div>
        <h1 className="text-3xl font-bold mb-2">
          {getGreeting()}, {profile?.full_name || 'عزيزي الطالب'}! 👋
        </h1>
        <p className="text-muted-foreground mb-6 max-w-2xl">
          نحن هنا لمساعدتك في رحلتك للدراسة في الخارج. ابدأ بتقديم طلبك الأول أو تصفح الجامعات المتاحة.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => navigate('/student-application')}>
            تقديم طلب جديد
            <ArrowRight className="mr-2 h-4 w-4" />
          </Button>
          <Button variant="outline" onClick={() => navigate('/universities')}>
            تصفح الجامعات
          </Button>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
    </div>
  )
}