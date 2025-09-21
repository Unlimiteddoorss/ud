import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import { useToast } from '@/components/ui/use-toast'

interface StudentApplicationFormSubmitProps {
  applicationData: any
  onSuccess?: () => void
  onError?: (error: any) => void
}

export function StudentApplicationFormSubmit({ 
  applicationData, 
  onSuccess, 
  onError 
}: StudentApplicationFormSubmitProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)
  const [submissionResult, setSubmissionResult] = useState<{
    success: boolean
    message: string
  } | null>(null)
  
  const navigate = useNavigate()
  const { toast } = useToast()

  const handleSubmit = async () => {
    setIsSubmitting(true)
    setShowConfirmDialog(false)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Simulate success
      setSubmissionResult({
        success: true,
        message: 'تم تقديم طلبك بنجاح! سيتم مراجعته والرد عليك خلال 3-5 أيام عمل.',
      })
      
      toast({
        title: 'تم تقديم الطلب',
        description: 'سنقوم بمراجعة طلبك والتواصل معك قريباً',
      })
      
      if (onSuccess) {
        onSuccess()
      }
      
      // Redirect after 3 seconds
      setTimeout(() => {
        navigate('/my-applications')
      }, 3000)
      
    } catch (error) {
      setSubmissionResult({
        success: false,
        message: 'حدث خطأ أثناء تقديم الطلب. يرجى المحاولة مرة أخرى.',
      })
      
      toast({
        title: 'خطأ في تقديم الطلب',
        description: 'يرجى التحقق من البيانات والمحاولة مرة أخرى',
        variant: 'destructive',
      })
      
      if (onError) {
        onError(error)
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submissionResult) {
    return (
      <Card className="max-w-lg mx-auto">
        <CardHeader className="text-center">
          {submissionResult.success ? (
            <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
          ) : (
            <AlertCircle className="h-16 w-16 text-red-600 mx-auto mb-4" />
          )}
          <CardTitle>
            {submissionResult.success ? 'تم تقديم الطلب بنجاح!' : 'فشل تقديم الطلب'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-center text-muted-foreground">
            {submissionResult.message}
          </p>
          {submissionResult.success && (
            <div className="mt-6 space-y-3">
              <Alert>
                <AlertTitle>الخطوات التالية:</AlertTitle>
                <AlertDescription>
                  <ul className="list-disc list-inside space-y-1 mt-2">
                    <li>سيتم مراجعة طلبك من قبل فريقنا المختص</li>
                    <li>ستتلقى إشعاراً عبر البريد الإلكتروني بحالة طلبك</li>
                    <li>يمكنك متابعة حالة طلبك من خلال لوحة التحكم</li>
                  </ul>
                </AlertDescription>
              </Alert>
            </div>
          )}
        </CardContent>
        <CardFooter className="justify-center">
          <Button onClick={() => navigate('/my-applications')}>
            {submissionResult.success ? 'عرض طلباتي' : 'العودة'}
          </Button>
        </CardFooter>
      </Card>
    )
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>تأكيد تقديم الطلب</CardTitle>
          <CardDescription>
            راجع المعلومات أدناه قبل تقديم الطلب النهائي
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>تنبيه مهم</AlertTitle>
            <AlertDescription>
              بمجرد تقديم الطلب، لن تتمكن من تعديل المعلومات. تأكد من صحة جميع البيانات المدخلة.
            </AlertDescription>
          </Alert>
          
          <div className="space-y-2">
            <h4 className="font-semibold">ملخص الطلب:</h4>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              <li>جميع المعلومات الشخصية مكتملة</li>
              <li>المعلومات الأكاديمية تم التحقق منها</li>
              <li>جميع المستندات المطلوبة تم رفعها</li>
              <li>البرنامج والجامعة تم اختيارهما</li>
            </ul>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline" onClick={() => navigate(-1)}>
            العودة للمراجعة
          </Button>
          <Button onClick={() => setShowConfirmDialog(true)} disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                جاري التقديم...
              </>
            ) : (
              'تقديم الطلب النهائي'
            )}
          </Button>
        </CardFooter>
      </Card>

      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>تأكيد تقديم الطلب</DialogTitle>
            <DialogDescription>
              هل أنت متأكد من رغبتك في تقديم هذا الطلب؟ لن تتمكن من تعديل المعلومات بعد التقديم.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowConfirmDialog(false)}>
              إلغاء
            </Button>
            <Button onClick={handleSubmit}>
              نعم، قدم الطلب
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}