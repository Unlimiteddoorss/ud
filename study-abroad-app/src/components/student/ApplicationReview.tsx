import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Checkbox } from '@/components/ui/checkbox'
import { ArrowRight, Edit2, CheckCircle, Loader2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useToast } from '@/components/ui/use-toast'

interface ApplicationReviewProps {
  formData: {
    personal: any
    academic: any
    documents: any
    program: any
  }
  onBack: () => void
  onEdit: (step: number) => void
}

export function ApplicationReview({ formData, onBack, onEdit }: ApplicationReviewProps) {
  const [agreed, setAgreed] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()
  const { toast } = useToast()

  const handleSubmit = async () => {
    if (!agreed) {
      toast({
        title: 'يرجى الموافقة على الشروط والأحكام',
        variant: 'destructive',
      })
      return
    }

    setIsSubmitting(true)
    
    // Simulate API call
    setTimeout(() => {
      toast({
        title: 'تم تقديم الطلب بنجاح!',
        description: 'سيتم مراجعة طلبك والرد عليك خلال 3-5 أيام عمل.',
      })
      navigate('/my-applications')
    }, 2000)
  }

  return (
    <>
      <CardHeader>
        <CardTitle>مراجعة الطلب</CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <Alert>
          <AlertDescription>
            يرجى مراجعة جميع المعلومات بعناية قبل تقديم الطلب. يمكنك العودة لأي خطوة لتعديل البيانات.
          </AlertDescription>
        </Alert>

        {/* Personal Information Review */}
        <div className="border rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">المعلومات الشخصية</h3>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => onEdit(1)}
            >
              <Edit2 className="h-4 w-4 ml-1" />
              تعديل
            </Button>
          </div>
          <div className="grid md:grid-cols-2 gap-3 text-sm">
            <div>
              <span className="text-muted-foreground">الاسم:</span>{' '}
              <span className="font-medium">
                {formData.personal.firstName} {formData.personal.lastName}
              </span>
            </div>
            <div>
              <span className="text-muted-foreground">الجنسية:</span>{' '}
              <span className="font-medium">{formData.personal.nationality}</span>
            </div>
            <div>
              <span className="text-muted-foreground">البريد الإلكتروني:</span>{' '}
              <span className="font-medium">{formData.personal.email}</span>
            </div>
            <div>
              <span className="text-muted-foreground">رقم الهاتف:</span>{' '}
              <span className="font-medium">{formData.personal.phone}</span>
            </div>
          </div>
        </div>

        {/* Academic Information Review */}
        <div className="border rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">المعلومات الأكاديمية</h3>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => onEdit(2)}
            >
              <Edit2 className="h-4 w-4 ml-1" />
              تعديل
            </Button>
          </div>
          <div className="grid md:grid-cols-2 gap-3 text-sm">
            <div>
              <span className="text-muted-foreground">المؤهل:</span>{' '}
              <span className="font-medium">{formData.academic.educationLevel}</span>
            </div>
            <div>
              <span className="text-muted-foreground">المعدل:</span>{' '}
              <span className="font-medium">
                {formData.academic.gpa} من {formData.academic.gpaScale}
              </span>
            </div>
            <div>
              <span className="text-muted-foreground">التخصص:</span>{' '}
              <span className="font-medium">{formData.academic.major}</span>
            </div>
            <div>
              <span className="text-muted-foreground">الجامعة:</span>{' '}
              <span className="font-medium">{formData.academic.university}</span>
            </div>
          </div>
        </div>

        {/* Documents Review */}
        <div className="border rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">المستندات المرفوعة</h3>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => onEdit(3)}
            >
              <Edit2 className="h-4 w-4 ml-1" />
              تعديل
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {Object.entries(formData.documents).map(([key, uploaded]) => (
              <div key={key} className="flex items-center gap-2 text-sm">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span>{getDocumentName(key)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Program Review */}
        <div className="border rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">البرنامج المختار</h3>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => onEdit(4)}
            >
              <Edit2 className="h-4 w-4 ml-1" />
              تعديل
            </Button>
          </div>
          <div className="grid md:grid-cols-2 gap-3 text-sm">
            <div>
              <span className="text-muted-foreground">البلد:</span>{' '}
              <span className="font-medium">{formData.program.country}</span>
            </div>
            <div>
              <span className="text-muted-foreground">الجامعة:</span>{' '}
              <span className="font-medium">{formData.program.university}</span>
            </div>
            <div>
              <span className="text-muted-foreground">البرنامج:</span>{' '}
              <span className="font-medium">{formData.program.program}</span>
            </div>
            <div>
              <span className="text-muted-foreground">موعد البدء:</span>{' '}
              <span className="font-medium">{formData.program.intake}</span>
            </div>
          </div>
        </div>

        {/* Terms and Conditions */}
        <div className="border rounded-lg p-4 bg-gray-50 dark:bg-gray-800/50">
          <div className="flex items-start gap-3">
            <Checkbox
              id="terms"
              checked={agreed}
              onCheckedChange={(checked) => setAgreed(checked as boolean)}
            />
            <label
              htmlFor="terms"
              className="text-sm leading-relaxed cursor-pointer"
            >
              أقر بأن جميع المعلومات المقدمة صحيحة ودقيقة، وأوافق على{' '}
              <a href="#" className="text-primary underline">
                الشروط والأحكام
              </a>{' '}
              و
              <a href="#" className="text-primary underline">
                سياسة الخصوصية
              </a>
              .
            </label>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="flex justify-between">
        <Button type="button" variant="outline" onClick={onBack} disabled={isSubmitting}>
          <ArrowRight className="ml-2 h-4 w-4" />
          السابق
        </Button>
        <Button onClick={handleSubmit} disabled={!agreed || isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="ml-2 h-4 w-4 animate-spin" />
              جاري التقديم...
            </>
          ) : (
            'تقديم الطلب'
          )}
        </Button>
      </CardFooter>
    </>
  )
}

function getDocumentName(key: string): string {
  const names: { [key: string]: string } = {
    passport: 'جواز السفر',
    transcript: 'كشف الدرجات',
    certificate: 'الشهادة',
    photo: 'صورة شخصية',
    cv: 'السيرة الذاتية',
    recommendation: 'خطابات التوصية',
  }
  return names[key] || key
}