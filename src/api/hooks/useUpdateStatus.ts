// PUT /api/statuses/:id mutation (see api/client.ts) with an optimistic cache
// update for the detail query. Used by routes/_app.edit.$id.tsx.
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateStatus } from '../client'
import { statusKeys, teamKeys } from '../queryKeys'
import type { StatusUpdate, UpdateStatusInput } from '../types'

interface UpdateStatusVariables {
  id: string
  input: UpdateStatusInput
}

interface MutationContext {
  previous?: StatusUpdate
}

export function useUpdateStatus() {
  const queryClient = useQueryClient()

  return useMutation<StatusUpdate, Error, UpdateStatusVariables, MutationContext>({
    mutationFn: ({ id, input }) => updateStatus(id, input),
    // Optimistic only here, not create/delete: this is the one mutation where
    // we already hold the full object client-side, so there's a real value to
    // show immediately, with a snapshot to roll back to on error.
    onMutate: async ({ id, input }) => {
      await queryClient.cancelQueries({ queryKey: statusKeys.detail(id) })
      const previous = queryClient.getQueryData<StatusUpdate>(statusKeys.detail(id))

      if (previous) {
        queryClient.setQueryData<StatusUpdate>(statusKeys.detail(id), {
          ...previous,
          ...input,
          blockers: input.blockers !== undefined ? input.blockers : previous.blockers,
        })
      }

      return { previous }
    },
    onError: (_error, { id }, context) => {
      if (context?.previous) {
        queryClient.setQueryData(statusKeys.detail(id), context.previous)
      }
    },
    onSettled: (_data, _error, { id }) => {
      queryClient.invalidateQueries({ queryKey: statusKeys.detail(id) })
      queryClient.invalidateQueries({ queryKey: statusKeys.lists() })
      queryClient.invalidateQueries({ queryKey: teamKeys.summary() })
    },
  })
}
