import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'

const personalInfoSchema = z.object({
  firstName: z.string().min(2, 'الاسم الأول يجب أن يكون حرفين على الأقل'),
  lastName: z.string().min(2, 'اسم العائلة يجب أن يكون حرفين على الأقل'),
  firstNameEn: z.string().min(2, 'First name must be at least 2 characters'),
  lastNameEn: z.string().min(2, 'Last name must be at least 2 characters'),
  nationality: z.string().min(1, 'يرجى اختيار الجنسية'),
  birthDate: z.string().min(1, 'يرجى إدخال تاريخ الميلاد'),
  gender: z.enum(['male', 'female'], {
    required_error: 'يرجى اختيار الجنس',
  }),
  passportNumber: z.string().min(5, 'رقم جواز السفر غير صحيح'),
  passportExpiry: z.string().min(1, 'يرجى إدخال تاريخ انتهاء الجواز'),
  phone: z.string().min(10, 'رقم الهاتف غير صحيح'),
  email: z.string().email('البريد الإلكتروني غير صحيح'),
  address: z.string().min(10, 'العنوان يجب أن يكون 10 أحرف على الأقل'),
})

type PersonalInfoFormData = z.infer<typeof personalInfoSchema>

interface PersonalInfoFormProps {
  data: any
  onComplete: (data: PersonalInfoFormData) => void
}

export function PersonalInfoForm({ data, onComplete }: PersonalInfoFormProps) {
  const form = useForm<PersonalInfoFormData>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: data || {},
  })

  const onSubmit = (values: PersonalInfoFormData) => {
    onComplete(values)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <CardHeader>
          <CardTitle>المعلومات الشخصية</CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="firstName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>الاسم الأول (بالعربية)</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="أحمد" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="lastName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>اسم العائلة (بالعربية)</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="محمد" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="firstNameEn"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>First Name (English)</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Ahmed" dir="ltr" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="lastNameEn"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Last Name (English)</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Mohammed" dir="ltr" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <FormField
              control={form.control}
              name="nationality"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>الجنسية</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="اختر الجنسية" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="SA">السعودية</SelectItem>
                      <SelectItem value="AE">الإمارات</SelectItem>
                      <SelectItem value="KW">الكويت</SelectItem>
                      <SelectItem value="QA">قطر</SelectItem>
                      <SelectItem value="BH">البحرين</SelectItem>
                      <SelectItem value="OM">عمان</SelectItem>
                      <SelectItem value="EG">مصر</SelectItem>
                      <SelectItem value="JO">الأردن</SelectItem>
                      <SelectItem value="other">أخرى</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="birthDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>تاريخ الميلاد</FormLabel>
                  <FormControl>
                    <Input {...field} type="date" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="gender"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>الجنس</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="اختر الجنس" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="male">ذكر</SelectItem>
                      <SelectItem value="female">أنثى</SelectItem>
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
              name="passportNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>رقم جواز السفر</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="A12345678" dir="ltr" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="passportExpiry"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>تاريخ انتهاء جواز السفر</FormLabel>
                  <FormControl>
                    <Input {...field} type="date" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>رقم الهاتف</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="+966 50 123 4567" dir="ltr" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>البريد الإلكتروني</FormLabel>
                  <FormControl>
                    <Input {...field} type="email" placeholder="email@example.com" dir="ltr" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="address"
            render={({ field }) => (
              <FormItem>
                <FormLabel>العنوان الكامل</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="المدينة، الحي، الشارع، رقم المبنى" />
                </FormControl>
                <FormDescription>
                  يرجى كتابة العنوان كاملاً بما في ذلك المدينة والحي
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </CardContent>
        
        <CardFooter>
          <Button type="submit" className="w-full">
            التالي
          </Button>
        </CardFooter>
      </form>
    </Form>
  )
}