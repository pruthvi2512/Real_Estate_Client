import { cn } from '@/utils/cn'

function Card({ children, className, ...props }) {
  return (
    <div
      className={cn(
        'rounded-xl border border-slate-200 bg-white p-6 shadow-sm',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

function CardHeader({ children, className }) {
  return (
    <div className={cn('mb-4 border-b border-slate-100 pb-4', className)}>
      {children}
    </div>
  )
}

function CardTitle({ children, className }) {
  return (
    <h3 className={cn('text-lg font-semibold text-slate-900', className)}>
      {children}
    </h3>
  )
}

function CardContent({ children, className }) {
  return <div className={cn('', className)}>{children}</div>
}

Card.Header = CardHeader
Card.Title = CardTitle
Card.Content = CardContent

export default Card
