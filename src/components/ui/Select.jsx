import { cn } from '@/utils/cn'

function Select({
  label,
  options = [],
  className,
  selectClassName,
  id,
  ...props
}) {
  const selectId = id || props.name

  return (
    <div className={cn('w-full', className)}>
      {label && (
        <label
          htmlFor={selectId}
          className="sr-only"
        >
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={cn(
          'w-full appearance-none bg-transparent py-3 pr-8 pl-1 text-sm text-slate-700 outline-none rounded-lg ',
          selectClassName,
        )}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export default Select
