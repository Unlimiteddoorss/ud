import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<React.PropsWithChildren, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // Replace with a real logger later
    console.error('ErrorBoundary caught an error:', error, info);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 24, color: 'crimson' }}>
          <h2>حدث خطأ غير متوقع</h2>
          <p>نأسف على الإزعاج. الرجاء تحديث الصفحة أو المحاولة لاحقًا.</p>
          <button onClick={this.handleReload} style={{ padding: '8px 12px', borderRadius: 8 }}>تحديث الصفحة</button>
        </div>
      );
    }
    return this.props.children;
  }
}

