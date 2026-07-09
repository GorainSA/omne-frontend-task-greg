// Query key factory shared by every hook in api/hooks/.
import type { StatusListFilters } from './types'

export const statusKeys = {
  all: ['statuses'] as const,
  lists: () => [...statusKeys.all, 'list'] as const,
  list: (filters: StatusListFilters) => [...statusKeys.lists(), filters] as const,
  details: () => [...statusKeys.all, 'detail'] as const,
  detail: (id: string) => [...statusKeys.details(), id] as const,
}

export const teamKeys = {
  all: ['teams'] as const,
  summary: () => [...teamKeys.all, 'summary'] as const,
}
