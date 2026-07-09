export type StatusValue = 'on_track' | 'blocked' | 'needs_review' | 'done'

export interface StatusUpdate {
  id: string
  authorId: string
  authorName: string
  authorAvatar: string
  teamId: string
  teamName: string
  project: string
  status: StatusValue
  body: string
  blockers: string | null
  statusDate: string
  createdAt: string
  updatedAt: string
}

export interface Team {
  id: string
  name: string
  memberCount: number
}

export interface TeamMember {
  id: string
  name: string
  teamName: string
  lastUpdate: string | null
  lastStatus: StatusValue | null
}

export interface TeamSummary {
  totalUpdatesThisWeek: number
  onTrackCount: number
  blockedCount: number
  needsReviewCount: number
  members: TeamMember[]
}

export interface Paginated<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export interface StatusListFilters {
  page?: number
  limit?: number
  status?: StatusValue
  team?: string
  search?: string
}

export interface StatusInput {
  teamId: string
  project: string
  status: StatusValue
  body: string
  blockers?: string | null
  statusDate: string
}

export type UpdateStatusInput = Partial<StatusInput>

export interface ApiErrorPayload {
  error: string
  details?: Record<string, string>
}
