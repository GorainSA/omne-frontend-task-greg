// Status badge driven by lib/statusMeta.ts. Used by StatusCard.tsx and
// TeamMembersTable.tsx.
import type { StatusValue } from '../../api/types'
import { statusMeta } from '../../lib/statusMeta'

export interface StatusChipProps {
  status: StatusValue
}

export function StatusChip({ status }: StatusChipProps) {
  const meta = statusMeta[status]

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs border ${meta.chipClassName}`}
    >
      {meta.label}
    </span>
  )
}
