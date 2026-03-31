import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null
    };
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0a192f] flex flex-col items-center justify-center p-6 text-[#ccd6f6]">
          <div className="bg-[#112240] p-8 rounded-3xl border border-[#233554] w-full max-w-lg shadow-2xl">
            <h1 className="text-2xl font-bold text-[#ff6b6b] mb-4">Oops, something went wrong.</h1>
            <p className="text-[#8892b0] mb-4">We're sorry, but an unexpected error occurred.</p>
            <pre className="bg-[#0a192f] p-4 rounded-xl text-sm overflow-auto text-[#8892b0] border border-[#233554]">
              {this.state.error?.message}
            </pre>
            <button
              className="mt-6 w-full bg-[#64ffda] text-[#0a192f] font-bold py-3 px-4 rounded-xl hover:bg-[#52e0c4] transition-colors"
              onClick={() => window.location.reload()}
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
