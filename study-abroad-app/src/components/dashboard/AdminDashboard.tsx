import { DashboardStats } from './DashboardStats'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  Users, 
  GraduationCap, 
  FileText, 
  TrendingUp, 
  Building2,
  DollarSign,
  Activity,
  UserCheck
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'

export function AdminDashboard() {
  const navigate = useNavigate()
  const { profile } = useAuth()

  const stats = [
    {
      title: 'إجمالي المستخدمين',
      value: '1,234',
      description: '+12% من الشهر الماضي',
      icon: Users,
      color: 'text-blue-600',
    },
    {
      title: 'الطلبات النشطة',
      value: '456',
      description: '123 طلب جديد هذا الأسبوع',
      icon: FileText,
      color: 'text-orange-600',
    },
    {
      title: 'الجامعات المسجلة',
      value: '89',
      description: '12 جامعة جديدة',
      icon: Building2,
      color: 'text-purple-600',
    },
    {
      title: 'الإيرادات الشهرية',
      value: '$45,678',
      description: '+23% نمو',
      icon: DollarSign,
      color: 'text-green-600',
    },
  ]

  const systemMetrics = [
    { label: 'معدل القبول', value: '78%', trend: 'up' },
    { label: 'رضا العملاء', value: '92%', trend: 'up' },
    { label: 'متوسط وقت المعالجة', value: '3.2 أيام', trend: 'down' },
    { label: 'الوكلاء النشطون', value: '45', trend: 'up' },
  ]

  const recentActivities = [
    {
      id: 1,
      type: 'user',
      message: 'تسجيل مستخدم جديد: سارة أحمد',
      time: 'منذ 5 دقائق',
      icon: UserCheck,
      color: 'text-green-600',
    },
    {
      id: 2,
      type: 'application',
      message: 'طلب جديد مقدم لجامعة هارفارد',
      time: 'منذ 15 دقيقة',
      icon: FileText,
      color: 'text-blue-600',
    },
    {
      id: 3,
      type: 'university',
      message: 'تم إضافة جامعة جديدة: جامعة ستانفورد',
      time: 'منذ ساعة',
      icon: Building2,
      color: 'text-purple-600',
    },
    {
      id: 4,
      type: 'system',
      message: 'تحديث النظام تم بنجاح',
      time: 'منذ 3 ساعات',
      icon: Activity,
      color: 'text-orange-600',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-background rounded-lg p-6 border">
        <h1 className="text-2xl font-bold mb-2">
          مرحباً, {profile?.full_name || 'المدير'}! 👋
        </h1>
        <p className="text-muted-foreground">
          إليك نظرة شاملة على أداء المنصة وآخر التحديثات
        </p>
      </div>

      <DashboardStats stats={stats} />

      <div className="grid lg:grid-cols-3 gap-6">
        {/* System Performance - Takes 2 columns */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>أداء النظام</CardTitle>
            <CardDescription>
              مؤشرات الأداء الرئيسية للمنصة
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {systemMetrics.map((metric, index) => (
                <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                  <span className="font-medium">{metric.label}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-lg">{metric.value}</span>
                    {metric.trend === 'up' ? (
                      <TrendingUp className="h-4 w-4 text-green-600" />
                    ) : (
                      <TrendingUp className="h-4 w-4 text-red-600 rotate-180" />
                    )}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-2 gap-3 mt-6">
              <Button onClick={() => navigate('/admin/reports')}>
                عرض التقارير المفصلة
              </Button>
              <Button variant="outline" onClick={() => navigate('/admin/analytics')}>
                تحليلات متقدمة
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>إجراءات سريعة</CardTitle>
            <CardDescription>
              وصول سريع للمهام الشائعة
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button 
              className="w-full justify-start" 
              variant="outline"
              onClick={() => navigate('/admin/users')}
            >
              <Users className="mr-2 h-4 w-4" />
              إدارة المستخدمين
            </Button>
            <Button 
              className="w-full justify-start" 
              variant="outline"
              onClick={() => navigate('/admin/universities')}
            >
              <Building2 className="mr-2 h-4 w-4" />
              إضافة جامعة
            </Button>
            <Button 
              className="w-full justify-start" 
              variant="outline"
              onClick={() => navigate('/admin/applications')}
            >
              <FileText className="mr-2 h-4 w-4" />
              مراجعة الطلبات
            </Button>
            <Button 
              className="w-full justify-start" 
              variant="outline"
              onClick={() => navigate('/admin/settings')}
            >
              <Activity className="mr-2 h-4 w-4" />
              إعدادات النظام
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activities */}
      <Card>
        <CardHeader>
          <CardTitle>آخر النشاطات</CardTitle>
          <CardDescription>
            النشاطات والأحداث الأخيرة في النظام
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivities.map((activity) => {
              const Icon = activity.icon
              return (
                <div key={activity.id} className="flex items-start gap-4">
                  <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-800`}>
                    <Icon className={`h-4 w-4 ${activity.color}`} />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{activity.message}</p>
                    <p className="text-sm text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              )
            })}
          </div>
          <Button 
            className="w-full mt-4" 
            variant="outline"
            onClick={() => navigate('/admin/activity-log')}
          >
            عرض جميع النشاطات
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}