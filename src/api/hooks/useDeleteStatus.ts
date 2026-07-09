// DELETE /api/statuses/:id mutation (see api/client.ts). Used by
// routes/_app.edit.$id.tsx.
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteStatus } from '../client'
import { statusKeys, teamKeys } from '../queryKeys'

export function useDeleteStatus() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteStatus,
    onSuccess: (_data, id) => {
      // Remove the cached detail rather than invalidating — a refetch would 404
      queryClient.removeQueries({ queryKey: statusKeys.detail(id) })
      queryClient.invalidateQueries({ queryKey: statusKeys.lists() })
      queryClient.invalidateQueries({ queryKey: teamKeys.summary() })
    },
  })
}
