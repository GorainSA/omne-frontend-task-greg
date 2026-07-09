// GET /api/team-summary query (see api/client.ts). Used by
// routes/_app.team.tsx.
import { useQuery } from '@tanstack/react-query'
import { getTeamSummary } from '../client'
import { teamKeys } from '../queryKeys'

export function useTeamSummary() {
  return useQuery({
    queryKey: teamKeys.summary(),
    queryFn: getTeamSummary,
  })
}
