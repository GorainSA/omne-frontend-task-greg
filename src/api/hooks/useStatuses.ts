// GET /api/statuses paginated-list query (see api/client.ts). Used by
// routes/_app.index.tsx and routes/_app.my-updates.tsx.
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { getStatuses } from '../client'
import { statusKeys } from '../queryKeys'
import type { StatusListFilters } from '../types'

export function useStatuses(filters: StatusListFilters) {
  return useQuery({
    queryKey: statusKeys.list(filters),
    queryFn: () => getStatuses(filters),
    placeholderData: keepPreviousData,
  })
}
