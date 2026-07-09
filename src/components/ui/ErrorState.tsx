// Retry-capable error block using ui/Button.tsx. Used by every
// data-fetching route (e.g. routes/_app.index.tsx, routes/_app.team.tsx).
import { AlertTriangle } from 'lucide-react'
import { Button } from './Button'

export interface ErrorStateProps {
  message?: string
  onRetry?: () => void
}

export function ErrorState({
  message = 'Something went wrong. Please try again.',
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 bg-white border border-danger-200 rounded-lg">
      <div className="w-12 h-12 mb-4 bg-danger-50 rounded-full flex items-center justify-center">
        <AlertTriangle className="w-6 h-6 text-danger-600" />
      </div>
      <p className="text-neutral-700 mb-4 text-center max-w-sm">{message}</p>
      {onRetry && (
        <Button variant="secondary" size="sm" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  )
}
