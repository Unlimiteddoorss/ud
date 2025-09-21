import { StudentDashboardWelcome } from './StudentDashboardWelcome'
import { DashboardStats } from './DashboardStats'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FileText, GraduationCap, MessageSquare, Clock } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export function StudentDashboard() {
  const navigate = useNavigate()

  const stats = [
    {
      title: 'الطلبات المقدمة',
      value: '3',
      description: 'طلب قيد المراجعة',
      icon: FileText,
      color: 'text-blue-600',
    },
    {
      title: 'الجامعات المحفوظة',
      value: '7',
      description: 'جامعة في قائمة المفضلة',
      icon: GraduationCap,
      color: 'text-green-600',
    },
    {
      title: 'الرسائل',
      value: '5',
      description: '2 رسالة جديدة',
      icon: MessageSquare,
      color: 'text-purple-600',
    },
    {
      title: 'المواعيد القادمة',
      value: '2',
      description: 'موعد هذا الأسبوع',
      icon: Clock,
      color: 'text-orange-600',
    },
  ]

  const recentApplications = [
    {
      id: 1,
      university: 'جامعة هارفارد',
      program: 'ماجستير إدارة الأعمال',
      status: 'قيد المراجعة',
      date: '2024-01-15',
    },
    {
      id: 2,
      university: 'جامعة أكسفورد',
      program: 'بكالوريوس الطب',
      status: 'مقبول',
      date: '2024-01-10',
    },
    {
      id: 3,
      university: 'معهد ماساتشوستس للتقنية',
      program: 'ماجستير علوم الحاسوب',
      status: 'في الانتظار',
      date: '2024-01-05',
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'مقبول':
        return 'text-green-600 bg-green-50'
      case 'مرفوض':
        return 'text-red-600 bg-red-50'
      case 'قيد المراجعة':
        return 'text-blue-600 bg-blue-50'
      default:
        return 'text-gray-600 bg-gray-50'
    }
  }

  return (
    <div className="space-y-6">
      <StudentDashboardWelcome />
      
      <DashboardStats stats={stats} />

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Applications */}
        <Card>
          <CardHeader>
            <CardTitle>آخر الطلبات المقدمة</CardTitle>
            <CardDescription>
              تتبع حالة طلباتك المقدمة للجامعات
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentApplications.map((app) => (
                <div
                  key={app.id}
                  className="flex items-center justify-between p-4 rounded-lg border hover:bg-accent cursor-pointer transition-colors"
                  onClick={() => navigate(`/applications/${app.id}`)}
                >
                  <div>
                    <h4 className="font-semibold">{app.university}</h4>
                    <p className="text-sm text-muted-foreground">{app.program}</p>
                    <p className="text-xs text-muted-foreground mt-1">{app.date}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(app.status)}`}>
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
            <Button 
              className="w-full mt-4" 
              variant="outline"
              onClick={() => navigate('/my-applications')}
            >
              عرض جميع الطلبات
            </Button>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>إجراءات سريعة</CardTitle>
            <CardDescription>
              ابدأ رحلتك الدراسية من هنا
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button 
              className="w-full justify-start" 
              variant="outline"
              onClick={() => navigate('/student-application')}
            >
              <FileText className="mr-2 h-4 w-4" />
              تقديم طلب جديد
            </Button>
            <Button 
              className="w-full justify-start" 
              variant="outline"
              onClick={() => navigate('/universities')}
            >
              <GraduationCap className="mr-2 h-4 w-4" />
              تصفح الجامعات
            </Button>
            <Button 
              className="w-full justify-start" 
              variant="outline"
              onClick={() => navigate('/messages')}
            >
              <MessageSquare className="mr-2 h-4 w-4" />
              مراسلة المستشار
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Deadlines */}
      <Card>
        <CardHeader>
          <CardTitle>المواعيد النهائية القادمة</CardTitle>
          <CardDescription>
            لا تفوت المواعيد المهمة
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-orange-50 dark:bg-orange-900/20">
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-orange-600" />
                <div>
                  <p className="font-medium">موعد تسليم المستندات - جامعة هارفارد</p>
                  <p className="text-sm text-muted-foreground">بقي 3 أيام</p>
                </div>
              </div>
              <Button size="sm" variant="outline">عرض التفاصيل</Button>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20">
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="font-medium">مقابلة عبر الإنترنت - جامعة أكسفورد</p>
                  <p className="text-sm text-muted-foreground">الثلاثاء، 2:00 مساءً</p>
                </div>
              </div>
              <Button size="sm" variant="outline">الانضمام</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}