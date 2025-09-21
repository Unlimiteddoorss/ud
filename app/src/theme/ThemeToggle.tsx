import { useTheme } from './ThemeProvider'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  return (
    <button onClick={toggleTheme} style={{ margin: '1rem' }} aria-label="Toggle theme">
      {theme === 'dark' ? '☀️ وضع نهاري' : '🌙 وضع ليلي'}
    </button>
  )
}

