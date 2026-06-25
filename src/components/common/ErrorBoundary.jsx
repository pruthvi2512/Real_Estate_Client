import { Component } from 'react'
import Button from '@/components/ui/Button'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo)
  }

  handleReset = () => {
    this.setState({ hasError: false })
    window.location.href = '/'
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
          <h1 className="text-2xl font-bold text-slate-900">
            Something went wrong
          </h1>
          <p className="max-w-md text-slate-600">
            An unexpected error occurred. Please refresh the page or return
            home.
          </p>
          <Button onClick={this.handleReset}>Go to Home</Button>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
