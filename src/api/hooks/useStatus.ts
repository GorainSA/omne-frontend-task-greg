// GET /api/statuses/:id query (see api/client.ts). Used by
// routes/_app.edit.$id.tsx.
import { useQuery } from '@tanstack/react-query'
import { getStatus } from '../client'
import { statusKeys } from '../queryKeys'

export function useStatus(id: string) {
  return useQuery({
    queryKey: statusKeys.detail(id),
    queryFn: () => getStatus(id),
    enabled: Boolean(id),
  })
}
