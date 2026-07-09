// Labeled select primitive. Used by StatusForm.tsx and StatusFilters.tsx.
import { ChevronDown } from 'lucide-react'
import { type SelectHTMLAttributes, useId } from 'react'
import { cn } from '../../lib/cn'

export interface SelectOption {
  value: string
  label: string
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  options: SelectOption[]
  placeholder?: string
}

export function Select({
  label,
  error,
  options,
  placeholder,
  id,
  className,
  ...props
}: SelectProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <div>
      {label && (
        <label htmlFor={inputId} className="block text-neutral-900 mb-2">
          {label}
          {props.required && <span className="text-danger-500"> *</span>}
        </label>
      )}
      <div className="relative">
        <select
          id={inputId}
          className={cn(
            'w-full appearance-none pl-4 pr-10 py-2 bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 cursor-pointer',
            error ? 'border-danger-300 bg-danger-50' : 'border-neutral-200',
            className,
          )}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${inputId}-error` : undefined}
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 pointer-events-none" />
      </div>
      {error && (
        <p id={`${inputId}-error`} className="mt-2 text-sm text-danger-600">
          {error}
        </p>
      )}
    </div>
  )
}
