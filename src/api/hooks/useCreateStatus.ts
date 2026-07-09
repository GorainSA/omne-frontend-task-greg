// POST /api/statuses mutation (see api/client.ts). Invalidates statusKeys.lists()
// and teamKeys.summary() from queryKeys.ts. Used by routes/_app.create.tsx.
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createStatus } from '../client'
import { statusKeys, teamKeys } from '../queryKeys'

export function useCreateStatus() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createStatus,
    // Invalidate rather than optimistically render (contrast useUpdateStatus.ts):
    // the server assigns id/authorId/createdAt, so there's nothing real to show
    // before it responds.
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: statusKeys.lists() })
      queryClient.invalidateQueries({ queryKey: teamKeys.summary() })
    },
  })
}
