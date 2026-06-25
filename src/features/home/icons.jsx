import { cn } from '@/utils/cn'

const iconClass = 'h-8 w-8 text-brand-600'

export function ShieldCheckIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn(iconClass, className)} aria-hidden="true">
      <path
        d="M12 2l8 4v6c0 5-3.5 9.5-8 10-4.5-.5-8-5-8-10V6l8-4z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M9 12l2 2 4-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ContactIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn(iconClass, className)} aria-hidden="true">
      <rect x="4" y="3" width="16" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="17" cy="17" r="3" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function CalendarCheckIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn(iconClass, className)} aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M9 15l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function SecureIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn(iconClass, className)} aria-hidden="true">
      <path
        d="M7 8V6a5 5 0 0110 0v2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <rect x="5" y="8" width="14" height="13" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 12v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export function HeartIcon({ className, filled = false }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('h-5 w-5', className)} aria-hidden="true">
      <path
        d="M12 20.5l-1.1-1C5.4 14.4 2 11.4 2 7.8 2 5.2 4.1 3 6.7 3c1.5 0 2.9.7 3.8 1.8C11.4 3.7 12.8 3 14.3 3 16.9 3 19 5.2 19 7.8c0 3.6-3.4 6.6-8.9 11.7L12 20.5z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill={filled ? 'currentColor' : 'none'}
      />
    </svg>
  )
}

export function LocationPinIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('h-8 w-8 text-white', className)} aria-hidden="true">
      <path
        d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z"
        fill="white"
        stroke="white"
        strokeWidth="1"
      />
      <circle cx="12" cy="10" r="2.5" fill="#16a34a" />
    </svg>
  )
}

const FEATURE_ICONS = {
  shield: ShieldCheckIcon,
  contact: ContactIcon,
  calendar: CalendarCheckIcon,
  secure: SecureIcon,
}

export function FeatureIcon({ name, className }) {
  const Icon = FEATURE_ICONS[name]
  return Icon ? <Icon className={className} /> : null
}
