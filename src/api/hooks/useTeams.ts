// GET /api/teams query (see api/client.ts). Used by StatusForm.tsx and
// StatusFilters.tsx (via the create/edit/feed routes).
import { useQuery } from '@tanstack/react-query'
import { getTeams } from '../client'
import { teamKeys } from '../queryKeys'

export function useTeams() {
  return useQuery({
    queryKey: teamKeys.all,
    queryFn: getTeams,
    staleTime: 1000 * 60 * 5,
  })
}
