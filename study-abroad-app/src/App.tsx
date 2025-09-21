import { Routes, Route } from 'react-router-dom'
import { Toaster } from '@/components/ui/toaster'
import { ThemeProvider } from '@/components/theme/ThemeProvider'
import { ErrorBoundary } from '@/components/shared/ErrorBoundary'
import { AuthProvider } from '@/hooks/useAuth'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'

// Import layouts
import { MainLayout } from '@/components/layout/MainLayout'
import { AuthLayout } from '@/components/layout/AuthLayout'
import { DashboardLayout } from '@/components/layout/DashboardLayout'

// Import pages
import LoginPage from '@/pages/Login'
import RegisterPage from '@/pages/Register'
import ForgotPasswordPage from '@/pages/ForgotPassword'
import Dashboard from '@/pages/Dashboard'
import AdminDashboardPage from '@/pages/admin/AdminDashboard'
import AgentDashboardPage from '@/pages/agent/AgentDashboard'
import StudentApplication from '@/pages/StudentApplication'

// Placeholder pages - will be replaced with actual components
function HomePage() {
  return (
    <div className="container py-12">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-5xl font-bold mb-6">مرحباً بك في منصة الدراسة في الخارج</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
          نساعدك في تحقيق حلمك بالدراسة في أفضل الجامعات العالمية
        </p>
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="p-6 rounded-lg border bg-card">
            <h3 className="text-lg font-semibold mb-2">أكثر من 500 جامعة</h3>
            <p className="text-muted-foreground">
              تصفح مجموعة واسعة من الجامعات العالمية
            </p>
          </div>
          <div className="p-6 rounded-lg border bg-card">
            <h3 className="text-lg font-semibold mb-2">دعم متكامل</h3>
            <p className="text-muted-foreground">
              نرافقك في جميع مراحل التقديم
            </p>
          </div>
          <div className="p-6 rounded-lg border bg-card">
            <h3 className="text-lg font-semibold mb-2">نجاح مضمون</h3>
            <p className="text-muted-foreground">
              معدل قبول يتجاوز 95%
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}


// Auth pages components without layout wrapper
function LoginContent() {
  return <LoginPage />
}

function RegisterContent() {
  return <RegisterPage />
}

function ForgotPasswordContent() {
  return <ForgotPasswordPage />
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <AuthProvider>
          <Routes>
            {/* Public routes with MainLayout */}
            <Route element={<MainLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<div>About Page</div>} />
              <Route path="/contact" element={<div>Contact Page</div>} />
              <Route path="/universities" element={<div>Universities Page</div>} />
              <Route path="/programs" element={<div>Programs Page</div>} />
            </Route>

            {/* Auth routes without layout (they have their own styling) */}
            <Route path="/login" element={<LoginContent />} />
            <Route path="/register" element={<RegisterContent />} />
            <Route path="/forgot-password" element={<ForgotPasswordContent />} />

            {/* Protected dashboard routes */}
            <Route
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/student-application" element={<StudentApplication />} />
              <Route path="/my-applications" element={<div>My Applications</div>} />
              <Route path="/messages" element={<div>Messages</div>} />
              <Route path="/settings" element={<div>Settings</div>} />
              
              {/* Admin routes */}
              <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
              <Route path="/admin/students" element={<div>Manage Students</div>} />
              <Route path="/admin/applications" element={<div>Manage Applications</div>} />
              <Route path="/admin/universities" element={<div>Manage Universities</div>} />
              <Route path="/admin/programs" element={<div>Manage Programs</div>} />
              <Route path="/admin/agents" element={<div>Manage Agents</div>} />
              
              {/* Agent routes */}
              <Route path="/agent/students" element={<div>Agent Students</div>} />
              <Route path="/agent/applications" element={<div>Agent Applications</div>} />
            </Route>
          </Routes>
          <Toaster />
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  )
}

export default App