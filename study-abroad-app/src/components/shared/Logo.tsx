import { GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'

interface LogoProps {
  className?: string
  showText?: boolean
}

export function Logo({ className = '', showText = true }: LogoProps) {
  return (
    <Link to="/" className={`flex items-center gap-2 ${className}`}>
      <GraduationCap className="h-8 w-8 text-primary" />
      {showText && (
        <span className="text-xl font-bold text-foreground">
          Study Abroad
        </span>
      )}
    </Link>
  )
}