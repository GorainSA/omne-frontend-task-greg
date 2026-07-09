// Create-status route: renders StatusForm.tsx, using api/hooks/useCreateStatus.ts,
// api/hooks/useTeams.ts, and lib/getStatusFormErrorProps.ts.
import { createFileRoute } from '@tanstack/react-router'
import { useCreateStatus } from '../api/hooks/useCreateStatus'
import { useTeams } from '../api/hooks/useTeams'
import { StatusForm } from '../components/status/StatusForm'
import { getStatusFormErrorProps } from '../lib/getStatusFormErrorProps'

export const Route = createFileRoute('/_app/create')({
  component: CreateStatusPage,
})

function CreateStatusPage() {
  const navigate = Route.useNavigate()
  const { data: teams } = useTeams()
  const createStatus = useCreateStatus()
  const formErrorProps = getStatusFormErrorProps(
    createStatus,
    'Something went wrong submitting your update. Please try again.',
  )

  return (
    <div className="h-full overflow-auto bg-neutral-50">
      <div className="max-w-2xl mx-auto px-4 md:px-8 py-12">
        <div className="mb-8">
          <h2 className="text-neutral-900 mb-2 text-xl font-medium">Create Status Update</h2>
          <p className="text-neutral-600">Share your progress with the team</p>
        </div>

        <div className="bg-white border border-neutral-200 rounded-lg p-8">
          <StatusForm
            teams={teams ?? []}
            submitLabel="Submit Update"
            isSubmitting={createStatus.isPending}
            serverErrors={formErrorProps.serverErrors}
            submitError={formErrorProps.submitError}
            onCancel={() => navigate({ to: '/' })}
            onSubmit={(input) => {
              createStatus.mutate(input, {
                onSuccess: () => navigate({ to: '/' }),
              })
            }}
          />
        </div>
      </div>
    </div>
  )
}
