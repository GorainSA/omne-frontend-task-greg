// Shared status label/style lookup used by StatusChip.tsx, StatusForm.tsx,
// and StatusFilters.tsx.
import type { StatusValue } from '../api/types'

export const STATUS_VALUES: readonly StatusValue[] = ['on_track', 'blocked', 'needs_review', 'done']

export const statusMeta: Record<StatusValue, { label: string; chipClassName: string }> = {
  on_track: {
    label: 'On Track',
    chipClassName: 'bg-success-100 text-success-700 border-success-200',
  },
  blocked: {
    label: 'Blocked',
    chipClassName: 'bg-danger-100 text-danger-700 border-danger-200',
  },
  needs_review: {
    label: 'Needs Review',
    chipClassName: 'bg-warning-100 text-warning-700 border-warning-200',
  },
  done: {
    label: 'Done',
    chipClassName: 'bg-primary-100 text-primary-700 border-primary-200',
  },
}
