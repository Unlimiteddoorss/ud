import { DashboardStats } from './DashboardStats'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Users, FileText, CheckCircle, Clock, TrendingUp, AlertCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'

export function AgentDashboard() {
  const navigate = useNavigate()
  const { profile } = useAuth()

  const stats = [
    {
      title: 'إجمالي الطلاب',
      value: '24',
      description: '3 طلاب جدد هذا الشهر',
      icon: Users,
      color: 'text-blue-600',
    },
    {
      title: 'الطلبات النشطة',
      value: '12',
      description: '5 طلبات تحتاج مراجعة',
      icon: FileText,
      color: 'text-orange-600',
    },
    {
      title: 'الطلبات المقبولة',
      value: '18',
      description: 'معدل القبول 75%',
      icon: CheckCircle,
      color: 'text-green-600',
    },
    {
      title: 'في الانتظار',
      value: '6',
      description: 'بانتظار رد الجامعات',
      icon: Clock,
      color: 'text-purple-600',
    },
  ]

  const recentStudents = [
    {
      id: 1,
      name: 'أحمد محمد',
      status: 'طلب جديد',
      university: 'جامعة هارفارد',
      date: '2024-01-20',
    },
    {
      id: 2,
      name: 'فاطمة الزهراء',
      status: 'قيد المراجعة',
      university: 'جامعة كامبريدج',
      date: '2024-01-19',
    },
    {
      id: 3,
      name: 'عبدالله السالم',
      status: 'مقبول',
      university: 'جامعة تورنتو',
      date: '2024-01-18',
    },
    {
      id: 4,
      name: 'مريم أحمد',
      status: 'في الانتظار',
      university: 'جامعة ملبورن',
      date: '2024-01-17',
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'مقبول':
        return 'text-green-600 bg-green-50'
      case 'طلب جديد':
        return 'text-blue-600 bg-blue-50'
      case 'قيد المراجعة':
        return 'text-orange-600 bg-orange-50'
      case 'في الانتظار':
        return 'text-purple-600 bg-purple-50'
      default:
        return 'text-gray-600 bg-gray-50'
    }
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-6">
        <h1 className="text-2xl font-bold mb-2">
          مرحباً, {profile?.full_name || 'الوكيل'}! 👋
        </h1>
        <p className="text-muted-foreground">
          إليك نظرة عامة على أداء طلابك وحالة طلباتهم
        </p>
      </div>

      <DashboardStats stats={stats} />

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Students - Takes 2 columns */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>آخر الطلاب</CardTitle>
            <CardDescription>
              الطلاب الذين يحتاجون متابعتك
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentStudents.map((student) => (
                <div
                  key={student.id}
                  className="flex items-center justify-between p-4 rounded-lg border hover:bg-accent cursor-pointer transition-colors"
                  onClick={() => navigate(`/agent/student/${student.id}`)}
                >
                  <div className="flex-1">
                    <h4 className="font-semibold">{student.name}</h4>
                    <p className="text-sm text-muted-foreground">{student.university}</p>
                    <p className="text-xs text-muted-foreground mt-1">{student.date}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(student.status)}`}>
                    {student.status}
                  </span>
                </div>
              ))}
            </div>
            <Button 
              className="w-full mt-4" 
              variant="outline"
              onClick={() => navigate('/agent/students')}
            >
              عرض جميع الطلاب
            </Button>
          </CardContent>
        </Card>

        {/* Performance Overview */}
        <Card>
          <CardHeader>
            <CardTitle>أداء الشهر</CardTitle>
            <CardDescription>
              إحصائيات الأداء لهذا الشهر
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-green-600" />
                <span className="text-sm">معدل القبول</span>
              </div>
              <span className="font-bold text-green-600">75%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-blue-600" />
                <span className="text-sm">طلاب جدد</span>
              </div>
              <span className="font-bold">3</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span className="text-sm">طلبات مقبولة</span>
              </div>
              <span className="font-bold">5</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-orange-600" />
                <span className="text-sm">تحتاج متابعة</span>
              </div>
              <span className="font-bold text-orange-600">8</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Action Items */}
      <Card>
        <CardHeader>
          <CardTitle>المهام العاجلة</CardTitle>
          <CardDescription>
            إجراءات تحتاج اهتمامك الفوري
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-orange-50 dark:bg-orange-900/20">
              <div>
                <p className="font-medium">مراجعة طلب أحمد محمد</p>
                <p className="text-sm text-muted-foreground">موعد التسليم: غداً</p>
              </div>
              <Button size="sm">مراجعة</Button>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20">
              <div>
                <p className="font-medium">متابعة مع جامعة كامبريدج</p>
                <p className="text-sm text-muted-foreground">بخصوص طلب فاطمة الزهراء</p>
              </div>
              <Button size="sm" variant="outline">متابعة</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}