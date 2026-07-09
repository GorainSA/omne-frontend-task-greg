// Feed card: links to the edit route, using Avatar.tsx and StatusChip.tsx.
// Used by routes/_app.index.tsx and routes/_app.my-updates.tsx.
import { Link } from '@tanstack/react-router'
import type { StatusUpdate } from '../../api/types'
import { formatRelativeTime } from '../../lib/formatRelativeTime'
import { Avatar } from '../ui/Avatar'
import { StatusChip } from './StatusChip'

export interface StatusCardProps {
  update: StatusUpdate
}

export function StatusCard({ update }: StatusCardProps) {
  return (
    <Link
      to="/edit/$id"
      params={{ id: update.id }}
      className="block bg-white border border-neutral-200 rounded-lg p-6 hover:shadow-md transition-all duration-200"
    >
      <div className="flex items-start gap-4">
        <Avatar src={update.authorAvatar} name={update.authorName} />

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <span className="text-neutral-900">{update.authorName}</span>
            <span className="text-neutral-500">·</span>
            <span className="text-neutral-500 text-sm">{update.teamName}</span>
            <span className="text-neutral-400 text-sm">{formatRelativeTime(update.createdAt)}</span>
          </div>

          <div className="mb-3">
            <StatusChip status={update.status} />
          </div>

          <p className="text-neutral-700 leading-relaxed">{update.body}</p>

          {update.blockers && (
            <div className="mt-3 text-sm text-danger-600">Blocked by: {update.blockers}</div>
          )}

          <div className="mt-3 text-sm text-neutral-500">Project: {update.project}</div>
        </div>
      </div>
    </Link>
  )
}
