import { Link } from 'react-router-dom'
import { ROUTES } from '@/routes/routeConstants'
import { cn } from '@/utils/cn'

function HouseIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={cn('h-7 w-7 text-brand-600', className)}
      aria-hidden="true"
    >
      <path
        d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z"
        fill="currentColor"
      />
    </svg>
  )
}

function Logo({ className }) {
  return (
    <Link
      to={ROUTES.HOME}
      className={cn('inline-flex items-center gap-2', className)}
    >
      <HouseIcon />
      <span className="text-xl font-bold tracking-tight text-slate-900">
        PlotFindr
      </span>
    </Link>
  )
}

export default Logo
