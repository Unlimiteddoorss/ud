import { useState } from 'react'
import { ApplicationSteps } from '@/components/student/ApplicationSteps'
import { PersonalInfoForm } from '@/components/student/PersonalInfoForm'
import { AcademicInfoForm } from '@/components/student/AcademicInfoForm'
import { DocumentsUploadForm } from '@/components/student/DocumentsUploadForm'
import { ProgramSelectionForm } from '@/components/student/ProgramSelectionForm'
import { ApplicationReview } from '@/components/student/ApplicationReview'
import { Card } from '@/components/ui/card'
import { RoleBasedAccess } from '@/components/auth/RoleBasedAccess'

export default function StudentApplication() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    personal: {},
    academic: {},
    documents: {},
    program: {},
  })

  const handleStepComplete = (stepData: any, stepType: string) => {
    setFormData(prev => ({
      ...prev,
      [stepType]: stepData,
    }))
    
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <PersonalInfoForm
            data={formData.personal}
            onComplete={(data) => handleStepComplete(data, 'personal')}
          />
        )
      case 2:
        return (
          <AcademicInfoForm
            data={formData.academic}
            onComplete={(data) => handleStepComplete(data, 'academic')}
            onBack={handleBack}
          />
        )
      case 3:
        return (
          <DocumentsUploadForm
            data={formData.documents}
            onComplete={(data) => handleStepComplete(data, 'documents')}
            onBack={handleBack}
          />
        )
      case 4:
        return (
          <ProgramSelectionForm
            data={formData.program}
            onComplete={(data) => handleStepComplete(data, 'program')}
            onBack={handleBack}
          />
        )
      case 5:
        return (
          <ApplicationReview
            formData={formData}
            onBack={handleBack}
            onEdit={(step) => setCurrentStep(step)}
          />
        )
      default:
        return null
    }
  }

  return (
    <RoleBasedAccess allowedRoles={['student']}>
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">تقديم طلب جديد</h1>
          <p className="text-muted-foreground">
            أكمل الخطوات التالية لتقديم طلبك للدراسة في الخارج
          </p>
        </div>

        <ApplicationSteps currentStep={currentStep} />

        <Card className="mt-8">
          {renderStep()}
        </Card>
      </div>
    </RoleBasedAccess>
  )
}