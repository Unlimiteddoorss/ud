import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowRight, Upload, File, X, CheckCircle } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Progress } from '@/components/ui/progress'

interface Document {
  id: string
  name: string
  required: boolean
  description: string
  file?: File
  uploaded?: boolean
}

interface DocumentsUploadFormProps {
  data: any
  onComplete: (data: any) => void
  onBack: () => void
}

export function DocumentsUploadForm({ data, onComplete, onBack }: DocumentsUploadFormProps) {
  const [documents, setDocuments] = useState<Document[]>([
    {
      id: 'passport',
      name: 'جواز السفر',
      required: true,
      description: 'صورة من جواز السفر (الصفحة الأولى)',
      uploaded: data?.passport ? true : false,
    },
    {
      id: 'transcript',
      name: 'كشف الدرجات',
      required: true,
      description: 'كشف درجات آخر مؤهل دراسي',
      uploaded: data?.transcript ? true : false,
    },
    {
      id: 'certificate',
      name: 'الشهادة الدراسية',
      required: true,
      description: 'شهادة آخر مؤهل دراسي',
      uploaded: data?.certificate ? true : false,
    },
    {
      id: 'photo',
      name: 'صورة شخصية',
      required: true,
      description: 'صورة شخصية بخلفية بيضاء',
      uploaded: data?.photo ? true : false,
    },
    {
      id: 'cv',
      name: 'السيرة الذاتية',
      required: false,
      description: 'السيرة الذاتية باللغة الإنجليزية (اختياري)',
      uploaded: data?.cv ? true : false,
    },
    {
      id: 'recommendation',
      name: 'خطابات التوصية',
      required: false,
      description: 'خطابات توصية من أساتذة أو أرباب عمل (اختياري)',
      uploaded: data?.recommendation ? true : false,
    },
  ])

  const [uploadProgress, setUploadProgress] = useState<{ [key: string]: number }>({})

  const handleFileSelect = (documentId: string, file: File) => {
    // Simulate upload progress
    setUploadProgress(prev => ({ ...prev, [documentId]: 0 }))
    
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        const currentProgress = prev[documentId] || 0
        if (currentProgress >= 100) {
          clearInterval(interval)
          setDocuments(docs => 
            docs.map(doc => 
              doc.id === documentId 
                ? { ...doc, file, uploaded: true }
                : doc
            )
          )
          return prev
        }
        return { ...prev, [documentId]: currentProgress + 10 }
      })
    }, 100)
  }

  const handleRemoveFile = (documentId: string) => {
    setDocuments(docs => 
      docs.map(doc => 
        doc.id === documentId 
          ? { ...doc, file: undefined, uploaded: false }
          : doc
      )
    )
    setUploadProgress(prev => {
      const newProgress = { ...prev }
      delete newProgress[documentId]
      return newProgress
    })
  }

  const handleSubmit = () => {
    const requiredDocs = documents.filter(doc => doc.required)
    const allRequiredUploaded = requiredDocs.every(doc => doc.uploaded)
    
    if (!allRequiredUploaded) {
      alert('يرجى رفع جميع المستندات المطلوبة')
      return
    }

    const uploadedData = documents.reduce((acc, doc) => {
      if (doc.uploaded) {
        acc[doc.id] = true
      }
      return acc
    }, {} as any)

    onComplete(uploadedData)
  }

  return (
    <>
      <CardHeader>
        <CardTitle>رفع المستندات</CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <Alert>
          <AlertDescription>
            يرجى رفع المستندات المطلوبة بصيغة PDF أو صورة (PNG, JPG). الحد الأقصى لحجم الملف 5 ميجابايت.
          </AlertDescription>
        </Alert>

        <div className="space-y-4">
          {documents.map((doc) => {
            const progress = uploadProgress[doc.id]
            const isUploading = progress !== undefined && progress < 100

            return (
              <div key={doc.id} className="border rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-medium flex items-center gap-2">
                      {doc.name}
                      {doc.required && <span className="text-red-500 text-sm">*</span>}
                    </h4>
                    <p className="text-sm text-muted-foreground">{doc.description}</p>
                  </div>
                  {doc.uploaded && !isUploading && (
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  )}
                </div>

                {!doc.uploaded && !isUploading && (
                  <label className="cursor-pointer">
                    <div className="mt-3 flex items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary transition-colors">
                      <div className="text-center">
                        <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                        <p className="text-sm text-gray-600">اضغط لرفع الملف</p>
                      </div>
                    </div>
                    <input
                      type="file"
                      className="hidden"
                      accept=".pdf,.png,.jpg,.jpeg"
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (file) {
                          handleFileSelect(doc.id, file)
                        }
                      }}
                    />
                  </label>
                )}

                {isUploading && (
                  <div className="mt-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">جاري الرفع...</span>
                      <span className="text-sm font-medium">{progress}%</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                  </div>
                )}

                {doc.uploaded && !isUploading && (
                  <div className="mt-3 flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="flex items-center gap-2">
                      <File className="h-4 w-4" />
                      <span className="text-sm">تم رفع الملف</span>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveFile(doc.id)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </CardContent>
      
      <CardFooter className="flex justify-between">
        <Button type="button" variant="outline" onClick={onBack}>
          <ArrowRight className="ml-2 h-4 w-4" />
          السابق
        </Button>
        <Button onClick={handleSubmit}>
          التالي
        </Button>
      </CardFooter>
    </>
  )
}