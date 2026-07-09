// Status feed route: renders StatusCard.tsx, StatusFilters.tsx, and
// ui/Pagination.tsx, backed by api/hooks/useStatuses.ts, useTeams.ts, and
// hooks/useDebouncedValue.ts for the search filter.
import { createFileRoute, Link } from '@tanstack/react-router'
import { Plus } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useStatuses } from '../api/hooks/useStatuses'
import { useTeams } from '../api/hooks/useTeams'
import type { StatusListFilters, StatusValue } from '../api/types'
import { StatusCard } from '../components/status/StatusCard'
import { StatusFilters, type StatusFiltersValue } from '../components/status/StatusFilters'
import { buttonVariants } from '../components/ui/Button'
import { ErrorState } from '../components/ui/ErrorState'
import { Pagination } from '../components/ui/Pagination'
import { Skeleton } from '../components/ui/Skeleton'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import { cn } from '../lib/cn'
import { STATUS_VALUES } from '../lib/statusMeta'

const PAGE_SIZE = 6

interface FeedSearch {
  page?: number
  status?: StatusValue
  team?: string
  search?: string
}

function isStatusValue(value: unknown): value is StatusValue {
  return typeof value === 'string' && (STATUS_VALUES as string[]).includes(value)
}

export const Route = createFileRoute('/_app/')({
  component: FeedPage,
  validateSearch: (search: Record<string, unknown>): FeedSearch => {
    const page = Number(search.page)
    return {
      page: Number.isFinite(page) && page > 0 ? page : 1,
      status: isStatusValue(search.status) ? search.status : undefined,
      team: typeof search.team === 'string' ? search.team : undefined,
      search: typeof search.search === 'string' ? search.search : undefined,
    }
  },
})

function FeedPage() {
  const search = Route.useSearch()
  const navigate = Route.useNavigate()
  const { data: teams } = useTeams()

  // Only the free-text search is buffered in local state (to debounce network
  // requests per keystroke) and resynced whenever the URL changes from outside
  // this component, e.g. browser back/forward. Status/team are discrete
  // selects, so they read and write the URL directly with no local copy —
  // that keeps them from ever drifting out of sync with what's actually queried.
  const [searchText, setSearchText] = useState(search.search ?? '')
  const debouncedSearchText = useDebouncedValue(searchText, 300)

  useEffect(() => {
    setSearchText(search.search ?? '')
  }, [search.search])

  useEffect(() => {
    if (debouncedSearchText === (search.search ?? '')) return
    navigate({
      search: (prev) => ({ ...prev, search: debouncedSearchText || undefined, page: 1 }),
      replace: true,
    })
  }, [debouncedSearchText, search.search, navigate])

  const filtersValue: StatusFiltersValue = {
    search: searchText,
    status: search.status ?? '',
    team: search.team ?? '',
  }

  function handleFiltersChange(next: StatusFiltersValue) {
    if (next.search !== searchText) {
      setSearchText(next.search)
      return
    }
    navigate({
      search: (prev) => ({
        ...prev,
        status: next.status || undefined,
        team: next.team || undefined,
        page: 1,
      }),
      replace: true,
    })
  }

  const queryFilters: StatusListFilters = {
    page: search.page,
    limit: PAGE_SIZE,
    status: search.status,
    team: search.team,
    search: search.search,
  }

  const { data, isPending, isFetching, isError, refetch } = useStatuses(queryFilters)

  return (
    <div className="h-full flex flex-col">
      <div className="bg-white border-b border-neutral-200 px-4 md:px-8 py-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-neutral-900 text-xl font-medium">Status Feed</h2>
          <Link to="/create" className={buttonVariants()}>
            <Plus className="w-4 h-4" />
            New Update
          </Link>
        </div>

        <StatusFilters value={filtersValue} teams={teams ?? []} onChange={handleFiltersChange} />
      </div>

      <div className="flex-1 overflow-auto px-4 md:px-8 py-6">
        <div
          className={cn(
            'max-w-4xl space-y-4 transition-opacity',
            isFetching && !isPending && 'opacity-60',
          )}
        >
          {isPending && (
            <>
              <Skeleton className="h-36" />
              <Skeleton className="h-36" />
              <Skeleton className="h-36" />
            </>
          )}

          {isError && <ErrorState onRetry={() => refetch()} />}

          {data && data.data.length === 0 && (
            <div className="text-center py-20 text-neutral-500">No updates match your filters.</div>
          )}

          {data?.data.map((update) => (
            <StatusCard key={update.id} update={update} />
          ))}
        </div>
      </div>

      {data && (
        <div className="bg-white border-t border-neutral-200 px-4 md:px-8 py-4">
          <div className="max-w-4xl">
            <Pagination
              page={data.pagination.page}
              totalPages={data.pagination.totalPages}
              total={data.pagination.total}
              limit={data.pagination.limit}
              onPageChange={(page) => navigate({ search: (prev) => ({ ...prev, page }) })}
            />
          </div>
        </div>
      )}
    </div>
  )
}
