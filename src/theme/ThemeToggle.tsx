import { useTheme } from './ThemeProvider';

export function ThemeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme();

  const toggle = () => {
    const next = resolvedTheme === 'dark' ? 'light' : 'dark';
    setTheme(next);
  };

  const label = resolvedTheme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن';

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`تبديل السمة (الحالي: ${resolvedTheme})`}
      style={{
        padding: '8px 12px',
        borderRadius: 8,
        border: '1px solid var(--border-color, #ccc)',
        background: 'var(--btn-bg, #fff)',
        cursor: 'pointer'
      }}
    >
      {label}
    </button>
  );
}

