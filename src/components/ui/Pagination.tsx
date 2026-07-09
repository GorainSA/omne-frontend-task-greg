// Pagination control. Used by routes/_app.index.tsx.
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '../../lib/cn'

export interface PaginationProps {
  page: number
  totalPages: number
  total: number
  limit: number
  onPageChange: (page: number) => void
}

const SIBLING_COUNT = 1

/** Builds a windowed page list like `1 … 4 5 6 … 12`, capped at a fixed
 * number of buttons regardless of totalPages so this stays usable at scale. */
function buildPageWindow(page: number, totalPages: number): (number | 'ellipsis')[] {
  const firstPage = 1
  const lastPage = totalPages
  const start = Math.max(page - SIBLING_COUNT, firstPage + 1)
  const end = Math.min(page + SIBLING_COUNT, lastPage - 1)

  const items: (number | 'ellipsis')[] = [firstPage]
  if (start > firstPage + 1) items.push('ellipsis')
  for (let p = start; p <= end; p++) items.push(p)
  if (end < lastPage - 1) items.push('ellipsis')
  if (lastPage > firstPage) items.push(lastPage)

  return items
}

export function Pagination({ page, totalPages, total, limit, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null

  const rangeStart = total === 0 ? 0 : (page - 1) * limit + 1
  const rangeEnd = Math.min(page * limit, total)
  const pages = buildPageWindow(page, totalPages)

  return (
    <div className="flex items-center justify-between flex-wrap gap-3">
      <div className="text-sm text-neutral-600">
        Showing {rangeStart} to {rangeEnd} of {total} updates
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page === 1}
          className="p-2 rounded-lg border border-neutral-200 hover:bg-neutral-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          aria-label="Previous page"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-1">
          {pages.map((p, index) =>
            p === 'ellipsis' ? (
              <span key={`ellipsis-${index}`} className="px-2 text-neutral-400">
                …
              </span>
            ) : (
              <button
                type="button"
                key={p}
                onClick={() => onPageChange(p)}
                aria-current={p === page ? 'page' : undefined}
                className={cn(
                  'min-w-10 h-10 px-3 rounded-lg transition-colors',
                  p === page
                    ? 'bg-primary-600 text-white'
                    : 'text-neutral-700 hover:bg-neutral-100',
                )}
              >
                {p}
              </button>
            ),
          )}
        </div>

        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          disabled={page === totalPages}
          className="p-2 rounded-lg border border-neutral-200 hover:bg-neutral-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          aria-label="Next page"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
