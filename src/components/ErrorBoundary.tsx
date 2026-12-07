import React from 'react';
import { Link } from 'react-router-dom';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'An unexpected application error occurred.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0B0D0F] text-[#F8F6F0] flex items-center justify-center p-6">
          <div className="max-w-lg w-full border border-[#C9A45C]/30 bg-[#181A1D] p-8">
            <p className="text-xs tracking-[0.2em] uppercase text-[#C9A45C] mb-3">
              System Notice
            </p>
            <h1 className="font-display text-2xl text-[#F8F6F0] mb-3">
              Unable to Complete Request
            </h1>
            <p className="text-sm text-[#A1A1AA] leading-relaxed mb-6">
              {this.state.errorMessage}
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => this.setState({ hasError: false, errorMessage: '' })}
                className="px-5 py-2.5 bg-[#C9A45C] text-[#0B0D0F] text-sm font-semibold hover:bg-[#d8b673] transition-colors cursor-pointer"
              >
                Try Again
              </button>
              <Link
                to="/"
                onClick={() => this.setState({ hasError: false, errorMessage: '' })}
                className="px-5 py-2.5 border border-white/20 text-[#F8F6F0] text-sm font-medium hover:border-[#C9A45C] transition-colors"
              >
                Return Home
              </Link>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
