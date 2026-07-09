// Team roster table using ui/Avatar.tsx and StatusChip.tsx. Used by
// routes/_app.team.tsx.
import type { TeamMember } from '../../api/types'
import { cn } from '../../lib/cn'
import { formatRelativeTime } from '../../lib/formatRelativeTime'
import { StatusChip } from '../status/StatusChip'
import { Avatar } from '../ui/Avatar'

export interface TeamMembersTableProps {
  members: TeamMember[]
}

export function TeamMembersTable({ members }: TeamMembersTableProps) {
  return (
    <div className="bg-white border border-neutral-200 rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-neutral-50 border-b border-neutral-200">
              <th className="text-left px-6 py-3.5 text-sm text-neutral-600">Name</th>
              <th className="text-left px-6 py-3.5 text-sm text-neutral-600">Team</th>
              <th className="text-left px-6 py-3.5 text-sm text-neutral-600">Last Update</th>
              <th className="text-left px-6 py-3.5 text-sm text-neutral-600">Status</th>
            </tr>
          </thead>
          <tbody>
            {members.map((member, index) => (
              <tr
                key={member.id}
                className={cn(
                  index !== members.length - 1 && 'border-b border-neutral-200',
                  'hover:bg-neutral-50 transition-colors',
                )}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <Avatar name={member.name} size="sm" />
                    <span className="text-neutral-900">{member.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-neutral-700">{member.teamName}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-neutral-600 text-sm">
                    {member.lastUpdate ? formatRelativeTime(member.lastUpdate) : 'No updates'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {member.lastStatus ? (
                    <StatusChip status={member.lastStatus} />
                  ) : (
                    <span className="text-neutral-400 text-sm">-</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
