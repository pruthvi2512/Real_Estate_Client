import { Link } from 'react-router-dom'
import { ROUTES } from '@/routes/routeConstants'
import Button from '@/components/ui/Button'

function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <p className="text-6xl font-bold text-primary-600">404</p>
      <h1 className="mt-4 text-2xl font-bold text-slate-900">Page not found</h1>
      <p className="mt-2 max-w-md text-slate-600">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link to={ROUTES.HOME} className="mt-8">
        <Button>Back to Home</Button>
      </Link>
    </div>
  )
}

export default NotFoundPage
