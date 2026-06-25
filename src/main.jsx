import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { ErrorBoundary } from '@/components/common'
import store from '@/app/store'
import App from '@/App'
import '@/index.css'

// Side-effect imports to register RTK Query endpoints
import '@/features/auth/authApi'
import '@/features/property/propertyApi'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <ErrorBoundary>
          <App />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#1e293b',
                color: '#f8fafc',
              },
              success: {
                iconTheme: { primary: '#22c55e', secondary: '#f8fafc' },
              },
              error: {
                iconTheme: { primary: '#ef4444', secondary: '#f8fafc' },
              },
            }}
          />
        </ErrorBoundary>
      </BrowserRouter>
    </Provider>
  </StrictMode>,
)
