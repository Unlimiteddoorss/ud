import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { ArrowRight } from 'lucide-react'

const academicInfoSchema = z.object({
  educationLevel: z.string().min(1, 'يرجى اختيار المستوى التعليمي'),
  graduationYear: z.string().min(4, 'يرجى إدخال سنة التخرج'),
  gpa: z.string().min(1, 'يرجى إدخال المعدل'),
  gpaScale: z.string().min(1, 'يرجى اختيار نظام المعدل'),
  major: z.string().min(2, 'يرجى إدخال التخصص'),
  university: z.string().min(2, 'يرجى إدخال اسم الجامعة/المدرسة'),
  country: z.string().min(2, 'يرجى إدخال البلد'),
  englishTest: z.string().optional(),
  englishScore: z.string().optional(),
  otherLanguage: z.string().optional(),
  otherLanguageLevel: z.string().optional(),
})

type AcademicInfoFormData = z.infer<typeof academicInfoSchema>

interface AcademicInfoFormProps {
  data: any
  onComplete: (data: AcademicInfoFormData) => void
  onBack: () => void
}

export function AcademicInfoForm({ data, onComplete, onBack }: AcademicInfoFormProps) {
  const form = useForm<AcademicInfoFormData>({
    resolver: zodResolver(academicInfoSchema),
    defaultValues: data || {},
  })

  const onSubmit = (values: AcademicInfoFormData) => {
    onComplete(values)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <CardHeader>
          <CardTitle>المعلومات الأكاديمية</CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="educationLevel"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>المستوى التعليمي الحالي</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="اختر المستوى التعليمي" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="high-school">ثانوية عامة</SelectItem>
                      <SelectItem value="diploma">دبلوم</SelectItem>
                      <SelectItem value="bachelor">بكالوريوس</SelectItem>
                      <SelectItem value="master">ماجستير</SelectItem>
                      <SelectItem value="phd">دكتوراه</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="graduationYear"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>سنة التخرج (المتوقعة)</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="2024" type="number" min="2000" max="2030" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="gpa"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>المعدل التراكمي</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="3.75" type="number" step="0.01" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="gpaScale"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>نظام المعدل</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="اختر النظام" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="4">من 4.0</SelectItem>
                      <SelectItem value="5">من 5.0</SelectItem>
                      <SelectItem value="100">من 100</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="space-y-4">
            <FormField
              control={form.control}
              name="major"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>التخصص</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="علوم الحاسب الآلي" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="university"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>اسم الجامعة/المدرسة</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="جامعة الملك سعود" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="country"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>البلد</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="المملكة العربية السعودية" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="space-y-4 border-t pt-6">
            <h3 className="font-semibold">اختبارات اللغة</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="englishTest"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>اختبار اللغة الإنجليزية</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="اختر الاختبار" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="none">لم أختبر بعد</SelectItem>
                        <SelectItem value="ielts">IELTS</SelectItem>
                        <SelectItem value="toefl">TOEFL</SelectItem>
                        <SelectItem value="duolingo">Duolingo</SelectItem>
                        <SelectItem value="other">آخر</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="englishScore"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>الدرجة</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="7.5" disabled={form.watch('englishTest') === 'none'} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="otherLanguage"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>لغات أخرى (اختياري)</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="الفرنسية، الألمانية..." />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="otherLanguageLevel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>المستوى</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="اختر المستوى" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="beginner">مبتدئ</SelectItem>
                        <SelectItem value="intermediate">متوسط</SelectItem>
                        <SelectItem value="advanced">متقدم</SelectItem>
                        <SelectItem value="native">متحدث أصلي</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="flex justify-between">
          <Button type="button" variant="outline" onClick={onBack}>
            <ArrowRight className="ml-2 h-4 w-4" />
            السابق
          </Button>
          <Button type="submit">
            التالي
          </Button>
        </CardFooter>
      </form>
    </Form>
  )
}