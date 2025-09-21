import { useState } from 'react'
import { StudentApplicationFormSubmit } from './StudentApplicationFormSubmit'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { FileText, Clock, CheckCircle } from 'lucide-react'

interface Application {
  id: string
  university: string
  program: string
  status: 'draft' | 'submitted' | 'in_review' | 'accepted' | 'rejected'
  submittedAt?: string
  lastUpdated: string
}

export function StudentApplicationForm() {
  const [applications] = useState<Application[]>([
    {
      id: '1',
      university: 'جامعة هارفارد',
      program: 'ماجستير إدارة الأعمال',
      status: 'submitted',
      submittedAt: '2024-01-15',
      lastUpdated: '2024-01-15',
    },
    {
      id: '2',
      university: 'جامعة أكسفورد',
      program: 'بكالوريوس الطب',
      status: 'draft',
      lastUpdated: '2024-01-20',
    },
  ])

  const getStatusColor = (status: Application['status']) => {
    switch (status) {
      case 'draft':
        return 'text-gray-600 bg-gray-50'
      case 'submitted':
        return 'text-blue-600 bg-blue-50'
      case 'in_review':
        return 'text-orange-600 bg-orange-50'
      case 'accepted':
        return 'text-green-600 bg-green-50'
      case 'rejected':
        return 'text-red-600 bg-red-50'
    }
  }

  const getStatusText = (status: Application['status']) => {
    switch (status) {
      case 'draft':
        return 'مسودة'
      case 'submitted':
        return 'تم الإرسال'
      case 'in_review':
        return 'قيد المراجعة'
      case 'accepted':
        return 'مقبول'
      case 'rejected':
        return 'مرفوض'
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>طلباتي</CardTitle>
        <CardDescription>
          إدارة طلبات التقديم للجامعات
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="all">جميع الطلبات</TabsTrigger>
            <TabsTrigger value="drafts">المسودات</TabsTrigger>
            <TabsTrigger value="submitted">المرسلة</TabsTrigger>
          </TabsList>
          
          <TabsContent value="all" className="space-y-4 mt-6">
            {applications.map((app) => (
              <div
                key={app.id}
                className="border rounded-lg p-4 hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <h4 className="font-semibold">{app.university}</h4>
                    <p className="text-sm text-muted-foreground">{app.program}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        آخر تحديث: {app.lastUpdated}
                      </span>
                      {app.submittedAt && (
                        <span className="flex items-center gap-1">
                          <CheckCircle className="h-3 w-3" />
                          تم الإرسال: {app.submittedAt}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(app.status)}`}>
                      {getStatusText(app.status)}
                    </span>
                    <Button size="sm" variant="outline">
                      <FileText className="h-4 w-4 ml-1" />
                      عرض
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </TabsContent>
          
          <TabsContent value="drafts" className="space-y-4 mt-6">
            {applications.filter(app => app.status === 'draft').map((app) => (
              <div
                key={app.id}
                className="border rounded-lg p-4 hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <h4 className="font-semibold">{app.university}</h4>
                    <p className="text-sm text-muted-foreground">{app.program}</p>
                    <p className="text-sm text-muted-foreground">
                      آخر تحديث: {app.lastUpdated}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="default">
                      إكمال الطلب
                    </Button>
                    <Button size="sm" variant="outline">
                      حذف
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </TabsContent>
          
          <TabsContent value="submitted" className="space-y-4 mt-6">
            {applications.filter(app => app.status !== 'draft').map((app) => (
              <div
                key={app.id}
                className="border rounded-lg p-4"
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <h4 className="font-semibold">{app.university}</h4>
                    <p className="text-sm text-muted-foreground">{app.program}</p>
                    <p className="text-sm text-muted-foreground">
                      تم الإرسال: {app.submittedAt}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(app.status)}`}>
                      {getStatusText(app.status)}
                    </span>
                    <Button size="sm" variant="outline">
                      <FileText className="h-4 w-4 ml-1" />
                      عرض التفاصيل
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}