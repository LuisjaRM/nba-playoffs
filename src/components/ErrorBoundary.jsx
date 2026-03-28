// src/components/ErrorBoundary.jsx
import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gray-950 flex items-center justify-center p-8">
          <div className="max-w-md w-full text-center">
            <p className="text-6xl mb-6">🏀</p>
            <h1 className="text-4xl font-bold text-orange-400 mb-2">Algo petó</h1>
            <p className="text-gray-400 mb-8">Ha habido un error inesperado. Puedes intentar recargar la página.</p>
            <p className="text-xs text-gray-600 font-mono bg-gray-900 rounded p-3 mb-8 text-left break-all">
              {this.state.error?.message}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="bg-orange-500 hover:bg-orange-400 text-black font-bold px-6 py-3 rounded transition-colors"
            >
              Recargar página
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
