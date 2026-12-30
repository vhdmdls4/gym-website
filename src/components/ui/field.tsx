import { useId, type ComponentProps } from 'react'
import { cn } from '@/lib/utils'

interface FieldProps extends ComponentProps<'input'> {
  label: string
  error?: string | undefined
}

/** Labelled input that announces its validation error. */
export function Field({ label, error, className, ...props }: FieldProps) {
  const id = useId()
  const errorId = `${id}-error`

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block font-semibold">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          'block min-h-12 w-full min-w-0 rounded-lg border-2 border-steel/50 bg-white px-3 text-base',
          error && 'border-plate-red'
        )}
        {...props}
      />
      {error && (
        <p id={errorId} className="mt-1.5 text-sm font-medium text-plate-red">
          {error}
        </p>
      )}
    </div>
  )
}
