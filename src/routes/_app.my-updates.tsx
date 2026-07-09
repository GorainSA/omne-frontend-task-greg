// "My Updates" route: renders StatusCard.tsx using api/hooks/useStatuses.ts,
// filtered client-side by lib/currentUser.ts (see DECISIONS.md).
import { createFileRoute, Link } from '@tanstack/react-router'
import { Plus, User } from 'lucide-react'
import { useStatuses } from '../api/hooks/useStatuses'
import { StatusCard } from '../components/status/StatusCard'
import { buttonVariants } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { ErrorState } from '../components/ui/ErrorState'
import { Skeleton } from '../components/ui/Skeleton'
import { CURRENT_USER_ID } from '../lib/currentUser'

export const Route = createFileRoute('/_app/my-updates')({
  component: MyUpdatesPage,
})

// The statuses endpoint has no authorId filter, so this fetches the max page size
// and filters client-side — fine at this data volume, but wouldn't scale as-is.
function MyUpdatesPage() {
  const { data, isPending, isError, refetch } = useStatuses({ limit: 50 })
  const myUpdates = data?.data.filter((update) => update.authorId === CURRENT_USER_ID) ?? []

  return (
    <div className="h-full overflow-auto bg-neutral-50">
      <div className="px-4 md:px-8 py-6">
        <div className="mb-8">
          <h2 className="text-neutral-900 mb-2 text-xl font-medium">My Updates</h2>
          <p className="text-neutral-600">View and manage your status updates</p>
        </div>

        {isPending && (
          <div className="max-w-4xl space-y-4">
            <Skeleton className="h-36" />
            <Skeleton className="h-36" />
          </div>
        )}

        {isError && <ErrorState onRetry={() => refetch()} />}

        {data && myUpdates.length === 0 && (
          <EmptyState
            icon={User}
            title="No updates yet"
            description="You haven't posted any status updates yet. Create your first update to get started."
            action={
              <Link to="/create" className={buttonVariants()}>
                <Plus className="w-4 h-4" />
                Create Update
              </Link>
            }
          />
        )}

        {data && myUpdates.length > 0 && (
          <div className="max-w-4xl space-y-4">
            {myUpdates.map((update) => (
              <StatusCard key={update.id} update={update} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
