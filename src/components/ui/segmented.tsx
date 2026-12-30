import { useId } from 'react'
import { cn } from '@/lib/utils'

interface SegmentedProps<T extends string | number> {
  legend: string
  options: readonly { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
  className?: string
}

/** Native radio group styled as a segmented control. */
export function Segmented<T extends string | number>({
  legend,
  options,
  value,
  onChange,
  className
}: SegmentedProps<T>) {
  const name = useId()

  return (
    <fieldset className={className}>
      <legend className="sr-only">{legend}</legend>
      <div className="inline-flex max-w-full flex-wrap gap-1 rounded-3xl border-2 border-rubber bg-white p-1">
        {options.map((option) => (
          <label
            key={option.value}
            className={cn(
              'relative flex min-h-10 cursor-pointer items-center rounded-full px-4 font-semibold transition-colors',
              'has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-rubber',
              option.value === value && 'bg-rubber text-white'
            )}
          >
            <input
              type="radio"
              name={name}
              checked={option.value === value}
              onChange={() => {
                onChange(option.value)
              }}
              className="absolute inset-0 cursor-pointer opacity-0"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
