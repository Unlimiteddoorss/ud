import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { ArrowRight, Search, Building2, GraduationCap } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'

const programSelectionSchema = z.object({
  country: z.string().min(1, 'يرجى اختيار البلد'),
  university: z.string().min(1, 'يرجى اختيار الجامعة'),
  degreeType: z.string().min(1, 'يرجى اختيار نوع الدرجة'),
  program: z.string().min(1, 'يرجى اختيار البرنامج'),
  intake: z.string().min(1, 'يرجى اختيار موعد البدء'),
  studyMode: z.enum(['on-campus', 'online', 'hybrid']),
  preferredLanguage: z.string().min(1, 'يرجى اختيار لغة الدراسة'),
})

type ProgramSelectionFormData = z.infer<typeof programSelectionSchema>

interface ProgramSelectionFormProps {
  data: any
  onComplete: (data: ProgramSelectionFormData) => void
  onBack: () => void
}

// Mock data - would come from API
const countries = [
  { id: 'usa', name: 'الولايات المتحدة الأمريكية' },
  { id: 'uk', name: 'المملكة المتحدة' },
  { id: 'canada', name: 'كندا' },
  { id: 'australia', name: 'أستراليا' },
  { id: 'germany', name: 'ألمانيا' },
  { id: 'france', name: 'فرنسا' },
]

const universities = {
  usa: [
    { id: 'harvard', name: 'جامعة هارفارد' },
    { id: 'mit', name: 'معهد ماساتشوستس للتقنية' },
    { id: 'stanford', name: 'جامعة ستانفورد' },
  ],
  uk: [
    { id: 'oxford', name: 'جامعة أكسفورد' },
    { id: 'cambridge', name: 'جامعة كامبريدج' },
    { id: 'imperial', name: 'إمبريال كوليدج لندن' },
  ],
  canada: [
    { id: 'toronto', name: 'جامعة تورنتو' },
    { id: 'ubc', name: 'جامعة بريتيش كولومبيا' },
    { id: 'mcgill', name: 'جامعة ماكجيل' },
  ],
}

const programs = {
  bachelor: [
    { id: 'cs', name: 'علوم الحاسب' },
    { id: 'eng', name: 'الهندسة' },
    { id: 'business', name: 'إدارة الأعمال' },
    { id: 'medicine', name: 'الطب' },
  ],
  master: [
    { id: 'mba', name: 'ماجستير إدارة الأعمال MBA' },
    { id: 'msc-cs', name: 'ماجستير علوم الحاسب' },
    { id: 'msc-eng', name: 'ماجستير الهندسة' },
    { id: 'msc-data', name: 'ماجستير علوم البيانات' },
  ],
  phd: [
    { id: 'phd-cs', name: 'دكتوراه علوم الحاسب' },
    { id: 'phd-eng', name: 'دكتوراه الهندسة' },
    { id: 'phd-business', name: 'دكتوراه إدارة الأعمال' },
  ],
}

export function ProgramSelectionForm({ data, onComplete, onBack }: ProgramSelectionFormProps) {
  const form = useForm<ProgramSelectionFormData>({
    resolver: zodResolver(programSelectionSchema),
    defaultValues: data || {
      studyMode: 'on-campus',
    },
  })

  const selectedCountry = form.watch('country')
  const selectedDegreeType = form.watch('degreeType')

  const onSubmit = (values: ProgramSelectionFormData) => {
    onComplete(values)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <CardHeader>
          <CardTitle>اختيار البرنامج الدراسي</CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <Alert>
            <AlertDescription>
              اختر البرنامج الدراسي المناسب لك. يمكنك التقديم لأكثر من برنامج لاحقاً.
            </AlertDescription>
          </Alert>

          <div className="grid md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="country"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>البلد</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="اختر البلد" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {countries.map((country) => (
                        <SelectItem key={country.id} value={country.id}>
                          {country.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="university"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>الجامعة</FormLabel>
                  <Select 
                    onValueChange={field.onChange} 
                    defaultValue={field.value}
                    disabled={!selectedCountry}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="اختر الجامعة" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {selectedCountry && universities[selectedCountry as keyof typeof universities]?.map((uni) => (
                        <SelectItem key={uni.id} value={uni.id}>
                          {uni.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="degreeType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>نوع الدرجة</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="اختر نوع الدرجة" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="bachelor">بكالوريوس</SelectItem>
                      <SelectItem value="master">ماجستير</SelectItem>
                      <SelectItem value="phd">دكتوراه</SelectItem>
                      <SelectItem value="diploma">دبلوم</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="program"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>البرنامج/التخصص</FormLabel>
                  <Select 
                    onValueChange={field.onChange} 
                    defaultValue={field.value}
                    disabled={!selectedDegreeType}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="اختر البرنامج" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {selectedDegreeType && programs[selectedDegreeType as keyof typeof programs]?.map((prog) => (
                        <SelectItem key={prog.id} value={prog.id}>
                          {prog.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="intake"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>موعد البدء</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="اختر موعد البدء" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="fall-2024">خريف 2024 (سبتمبر)</SelectItem>
                      <SelectItem value="spring-2025">ربيع 2025 (يناير)</SelectItem>
                      <SelectItem value="summer-2025">صيف 2025 (مايو)</SelectItem>
                      <SelectItem value="fall-2025">خريف 2025 (سبتمبر)</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="preferredLanguage"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>لغة الدراسة</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="اختر لغة الدراسة" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="english">الإنجليزية</SelectItem>
                      <SelectItem value="arabic">العربية</SelectItem>
                      <SelectItem value="french">الفرنسية</SelectItem>
                      <SelectItem value="german">الألمانية</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="studyMode"
            render={({ field }) => (
              <FormItem>
                <FormLabel>نمط الدراسة</FormLabel>
                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    className="grid grid-cols-3 gap-4"
                  >
                    <div>
                      <RadioGroupItem value="on-campus" id="on-campus" className="peer sr-only" />
                      <label
                        htmlFor="on-campus"
                        className="flex flex-col items-center justify-center p-4 border-2 rounded-lg cursor-pointer hover:bg-accent peer-checked:border-primary peer-checked:bg-primary/10"
                      >
                        <Building2 className="h-6 w-6 mb-2" />
                        <span className="text-sm font-medium">حضوري</span>
                      </label>
                    </div>
                    <div>
                      <RadioGroupItem value="online" id="online" className="peer sr-only" />
                      <label
                        htmlFor="online"
                        className="flex flex-col items-center justify-center p-4 border-2 rounded-lg cursor-pointer hover:bg-accent peer-checked:border-primary peer-checked:bg-primary/10"
                      >
                        <GraduationCap className="h-6 w-6 mb-2" />
                        <span className="text-sm font-medium">عن بُعد</span>
                      </label>
                    </div>
                    <div>
                      <RadioGroupItem value="hybrid" id="hybrid" className="peer sr-only" />
                      <label
                        htmlFor="hybrid"
                        className="flex flex-col items-center justify-center p-4 border-2 rounded-lg cursor-pointer hover:bg-accent peer-checked:border-primary peer-checked:bg-primary/10"
                      >
                        <Search className="h-6 w-6 mb-2" />
                        <span className="text-sm font-medium">مختلط</span>
                      </label>
                    </div>
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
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