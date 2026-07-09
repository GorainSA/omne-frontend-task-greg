// Labeled textarea primitive. Used by StatusForm.tsx.
import { type TextareaHTMLAttributes, useId } from 'react'
import { cn } from '../../lib/cn'

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
  error?: string
  hint?: string
}

export function TextArea({ label, error, hint, id, className, ...props }: TextAreaProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <div>
      <label htmlFor={inputId} className="block text-neutral-900 mb-2">
        {label}
        {props.required ? (
          <span className="text-danger-500"> *</span>
        ) : (
          <span className="text-neutral-400"> (optional)</span>
        )}
      </label>
      <textarea
        id={inputId}
        className={cn(
          'w-full px-4 py-2 bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none',
          error ? 'border-danger-300 bg-danger-50' : 'border-neutral-200',
          className,
        )}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...props}
      />
      {error && (
        <p id={`${inputId}-error`} className="mt-2 text-sm text-danger-600">
          {error}
        </p>
      )}
      {!error && hint && <p className="mt-2 text-sm text-neutral-500">{hint}</p>}
    </div>
  )
}
