// Search/status/team filter bar for the feed, built on ui/Select.tsx and
// lib/statusMeta.ts. Used by routes/_app.index.tsx.
import { Search } from 'lucide-react'
import type { StatusValue, Team } from '../../api/types'
import { STATUS_VALUES, statusMeta } from '../../lib/statusMeta'
import { Select } from '../ui/Select'

export interface StatusFiltersValue {
  search: string
  status: StatusValue | ''
  team: string
}

export interface StatusFiltersProps {
  value: StatusFiltersValue
  teams: Team[]
  onChange: (value: StatusFiltersValue) => void
}

const statusOptions = STATUS_VALUES.map((status) => ({
  value: status,
  label: statusMeta[status].label,
}))

export function StatusFilters({ value, teams, onChange }: StatusFiltersProps) {
  const teamOptions = teams.map((team) => ({ value: team.id, label: team.name }))

  return (
    <div className="flex items-center gap-4 flex-col sm:flex-row">
      <div className="flex-1 relative w-full">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
        <input
          type="text"
          placeholder="Search updates..."
          value={value.search}
          onChange={(e) => onChange({ ...value, search: e.target.value })}
          className="w-full pl-10 pr-4 py-2 bg-neutral-100 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
      </div>

      <div className="flex items-center gap-4 w-full sm:w-auto">
        <Select
          aria-label="Filter by status"
          value={value.status}
          onChange={(e) => onChange({ ...value, status: e.target.value as StatusValue | '' })}
          options={statusOptions}
          placeholder="All Statuses"
          className="bg-neutral-100"
        />
        <Select
          aria-label="Filter by team"
          value={value.team}
          onChange={(e) => onChange({ ...value, team: e.target.value })}
          options={teamOptions}
          placeholder="All Teams"
          className="bg-neutral-100"
        />
      </div>
    </div>
  )
}
