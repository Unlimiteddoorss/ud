import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ApplicationStepsProps {
  currentStep: number
}

const steps = [
  { id: 1, title: 'المعلومات الشخصية', description: 'بياناتك الأساسية' },
  { id: 2, title: 'المعلومات الأكاديمية', description: 'مؤهلاتك الدراسية' },
  { id: 3, title: 'المستندات', description: 'رفع الوثائق المطلوبة' },
  { id: 4, title: 'اختيار البرنامج', description: 'الجامعة والتخصص' },
  { id: 5, title: 'المراجعة والإرسال', description: 'تأكيد البيانات' },
]

export function ApplicationSteps({ currentStep }: ApplicationStepsProps) {
  return (
    <div className="relative">
      <div className="absolute top-5 left-0 w-full h-0.5 bg-gray-200 dark:bg-gray-700" />
      
      <div className="relative flex justify-between">
        {steps.map((step) => {
          const isCompleted = step.id < currentStep
          const isCurrent = step.id === currentStep
          
          return (
            <div key={step.id} className="flex flex-col items-center">
              <div
                className={cn(
                  "w-10 h-10 rounded-full border-2 flex items-center justify-center bg-background z-10 transition-colors",
                  isCompleted && "bg-primary border-primary text-primary-foreground",
                  isCurrent && "border-primary text-primary",
                  !isCompleted && !isCurrent && "border-gray-300 text-gray-400"
                )}
              >
                {isCompleted ? (
                  <Check className="h-5 w-5" />
                ) : (
                  <span className="text-sm font-semibold">{step.id}</span>
                )}
              </div>
              
              <div className="mt-2 text-center">
                <p className={cn(
                  "text-sm font-medium",
                  isCurrent && "text-primary",
                  !isCurrent && "text-muted-foreground"
                )}>
                  {step.title}
                </p>
                <p className="text-xs text-muted-foreground mt-1 hidden sm:block">
                  {step.description}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}