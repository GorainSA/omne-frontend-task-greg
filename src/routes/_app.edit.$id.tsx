// Edit/delete-status route: renders StatusForm.tsx, using api/hooks/useStatus.ts,
// useUpdateStatus.ts, useDeleteStatus.ts, useTeams.ts, and lib/getStatusFormErrorProps.ts.
import { createFileRoute } from '@tanstack/react-router'
import { Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useDeleteStatus } from '../api/hooks/useDeleteStatus'
import { useStatus } from '../api/hooks/useStatus'
import { useTeams } from '../api/hooks/useTeams'
import { useUpdateStatus } from '../api/hooks/useUpdateStatus'
import { StatusForm } from '../components/status/StatusForm'
import { Button } from '../components/ui/Button'
import { ErrorState } from '../components/ui/ErrorState'
import { Skeleton } from '../components/ui/Skeleton'
import { getStatusFormErrorProps } from '../lib/getStatusFormErrorProps'

export const Route = createFileRoute('/_app/edit/$id')({
  component: EditStatusPage,
})

function EditStatusPage() {
  const { id } = Route.useParams()
  const navigate = Route.useNavigate()
  const { data: teams } = useTeams()
  const { data: status, isPending, isError, refetch } = useStatus(id)
  const updateStatus = useUpdateStatus()
  const deleteStatus = useDeleteStatus()
  const [confirmDelete, setConfirmDelete] = useState(false)
  const formErrorProps = getStatusFormErrorProps(
    updateStatus,
    'Something went wrong saving your update. Please try again.',
  )

  return (
    <div className="h-full overflow-auto bg-neutral-50">
      <div className="max-w-2xl mx-auto px-4 md:px-8 py-12">
        <div className="mb-8">
          <h2 className="text-neutral-900 mb-2 text-xl font-medium">Edit Status Update</h2>
          <p className="text-neutral-600">Update your progress for the team</p>
        </div>

        <div className="bg-white border border-neutral-200 rounded-lg p-8">
          {isPending && <Skeleton className="h-96" />}

          {isError && <ErrorState onRetry={() => refetch()} />}

          {status && (
            <StatusForm
              teams={teams ?? []}
              initialValues={{
                teamId: status.teamId,
                project: status.project,
                status: status.status,
                body: status.body,
                blockers: status.blockers,
                statusDate: status.statusDate,
              }}
              submitLabel="Save Changes"
              isSubmitting={updateStatus.isPending}
              serverErrors={formErrorProps.serverErrors}
              submitError={formErrorProps.submitError}
              onCancel={() => navigate({ to: '/' })}
              onSubmit={(input) => {
                updateStatus.mutate({ id, input }, { onSuccess: () => navigate({ to: '/' }) })
              }}
            />
          )}
        </div>

        {status && (
          // Inline two-step confirm instead of a modal/AlertDialog: this is a
          // single, low-stakes confirm already scoped to a focused part of the
          // page. A modal's focus-trap/backdrop/escape wiring would be worth it
          // if this pattern needed to repeat elsewhere (bulk delete, delete from
          // the feed) — not for one button.
          <div className="mt-6 pt-6 border-t border-neutral-200">
            {!confirmDelete ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setConfirmDelete(true)}
                className="text-danger-600 hover:bg-danger-50 hover:text-danger-700"
              >
                <Trash2 className="w-4 h-4" />
                Delete this update
              </Button>
            ) : (
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-sm text-danger-700">
                  This will permanently delete the update. Are you sure?
                </span>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    aria-label="Cancel deletion"
                    onClick={() => setConfirmDelete(false)}
                    disabled={deleteStatus.isPending}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    aria-label="Confirm deletion"
                    className="bg-danger-600 hover:bg-danger-700 focus-visible:ring-danger-500"
                    onClick={() => {
                      deleteStatus.mutate(id, { onSuccess: () => navigate({ to: '/' }) })
                    }}
                    disabled={deleteStatus.isPending}
                  >
                    {deleteStatus.isPending ? 'Deleting…' : 'Delete'}
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
