// Team overview route: renders MetricCard.tsx, TeamMembersTable.tsx, and
// ui/EmptyState.tsx, backed by api/hooks/useTeamSummary.ts.
import { createFileRoute, Link } from '@tanstack/react-router'
import { AlertCircle, Clock, FileText, TrendingUp } from 'lucide-react'
import { useTeamSummary } from '../api/hooks/useTeamSummary'
import { MetricCard } from '../components/team/MetricCard'
import { TeamMembersTable } from '../components/team/TeamMembersTable'
import { buttonVariants } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { ErrorState } from '../components/ui/ErrorState'
import { Skeleton } from '../components/ui/Skeleton'

export const Route = createFileRoute('/_app/team')({
  component: TeamOverviewPage,
})

function TeamOverviewPage() {
  const { data: summary, isPending, isError, refetch } = useTeamSummary()
  // "Has anyone ever posted," not "did anyone post this week" (totalUpdatesThisWeek === 0)
  // — the latter would show the empty state for a team that's just quiet this week
  // but has history, which isn't what "no updates yet" should mean.
  const hasAnyUpdates = summary?.members.some((member) => member.lastUpdate !== null) ?? true

  return (
    <div className="h-full overflow-auto">
      <div className="px-4 md:px-8 py-6">
        <div className="mb-8">
          <h2 className="text-neutral-900 mb-2 text-xl font-medium">Team Overview</h2>
          <p className="text-neutral-600">Track team progress at a glance</p>
        </div>

        {isPending && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              <Skeleton className="h-28" />
              <Skeleton className="h-28" />
              <Skeleton className="h-28" />
              <Skeleton className="h-28" />
            </div>
            <Skeleton className="h-64" />
          </div>
        )}

        {isError && <ErrorState onRetry={() => refetch()} />}

        {summary && !hasAnyUpdates && (
          <EmptyState
            icon={FileText}
            title="No updates yet"
            description="Your team hasn't posted any status updates yet. Be the first to share your progress!"
            action={
              <Link to="/create" className={buttonVariants()}>
                Create First Update
              </Link>
            }
          />
        )}

        {summary && hasAnyUpdates && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8">
              <MetricCard
                label="Total Updates"
                value={summary.totalUpdatesThisWeek}
                subLabel="this week"
                icon={FileText}
                variant="primary"
              />
              <MetricCard
                label="On Track"
                value={summary.onTrackCount}
                subLabel="projects"
                icon={TrendingUp}
                variant="success"
              />
              <MetricCard
                label="Blocked"
                value={summary.blockedCount}
                subLabel="projects"
                icon={AlertCircle}
                variant="danger"
              />
              <MetricCard
                label="Needs Review"
                value={summary.needsReviewCount}
                subLabel="projects"
                icon={Clock}
                variant="warning"
              />
            </div>

            <TeamMembersTable members={summary.members} />
          </>
        )}
      </div>
    </div>
  )
}
