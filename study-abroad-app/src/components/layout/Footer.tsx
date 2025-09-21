import { Link } from 'react-router-dom'
import { Logo } from '@/components/shared/Logo'
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-300">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <Logo className="mb-4" showText={true} />
            <p className="text-sm">
              منصة متخصصة في مساعدة الطلاب على تحقيق أحلامهم بالدراسة في أفضل الجامعات العالمية.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">روابط سريعة</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/universities" className="hover:text-primary transition-colors">
                  الجامعات
                </Link>
              </li>
              <li>
                <Link to="/programs" className="hover:text-primary transition-colors">
                  البرامج الدراسية
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-primary transition-colors">
                  خدماتنا
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-primary transition-colors">
                  من نحن
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-white mb-4">خدماتنا</h3>
            <ul className="space-y-2">
              <li>استشارات التقديم</li>
              <li>ترجمة الوثائق</li>
              <li>التأشيرات والسفر</li>
              <li>السكن الجامعي</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4">تواصل معنا</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span dir="ltr">+966 12 345 6789</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>info@studyabroad.sa</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-1" />
                <span>الرياض، المملكة العربية السعودية</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>
            جميع الحقوق محفوظة © {currentYear} Study Abroad Platform
          </p>
        </div>
      </div>
    </footer>
  )
}