import { ThemeToggle } from '@/theme/ThemeToggle';

export default function App() {
  return (
    <div style={{ padding: 24, fontFamily: 'system-ui, sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <h1 style={{ margin: 0 }}>بوابة التعليم</h1>
        <ThemeToggle />
      </header>
      <main style={{ marginTop: 24 }}>
        <p>التطبيق جاهز — ابدأ البناء خطوة بخطوة.</p>
      </main>
    </div>
  );
}

