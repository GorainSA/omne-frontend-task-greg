// Typed fetch layer for api-spec.md's endpoints. Every route ultimately reads
// errors through ApiError below rather than handling `fetch` directly.
import type {
  ApiErrorPayload,
  Paginated,
  StatusInput,
  StatusListFilters,
  StatusUpdate,
  Team,
  TeamSummary,
  UpdateStatusInput,
} from './types'

// Carries `status` alongside the message so callers can distinguish "the server
// rejected this" (400, has `details` for per-field errors) from "something
// broke" (500, no `details`) — see lib/getStatusFormErrorProps.ts for where
// that distinction actually gets used.
export class ApiError extends Error {
  details?: Record<string, string>

  constructor(
    payload: ApiErrorPayload,
    public status: number,
  ) {
    super(payload.error)
    this.name = 'ApiError'
    this.details = payload.details
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers },
  })

  // Only DELETE returns 204 (api-spec.md) and every DELETE caller (useDeleteStatus)
  // ignores the resolved value, so the empty body never actually needs to satisfy T.
  if (response.status === 204) {
    return undefined as T
  }

  const payload = await response.json()

  if (!response.ok) {
    throw new ApiError(payload as ApiErrorPayload, response.status)
  }

  return payload as T
}

function buildQuery(filters: StatusListFilters): string {
  const params = new URLSearchParams()
  if (filters.page) params.set('page', String(filters.page))
  if (filters.limit) params.set('limit', String(filters.limit))
  if (filters.status) params.set('status', filters.status)
  if (filters.team) params.set('team', filters.team)
  if (filters.search) params.set('search', filters.search)
  const query = params.toString()
  return query ? `?${query}` : ''
}

export function getStatuses(filters: StatusListFilters): Promise<Paginated<StatusUpdate>> {
  return request(`/api/statuses${buildQuery(filters)}`)
}

export function getStatus(id: string): Promise<StatusUpdate> {
  return request(`/api/statuses/${id}`)
}

export function createStatus(input: StatusInput): Promise<StatusUpdate> {
  return request('/api/statuses', {
    method: 'POST',
    body: JSON.stringify(input),
  })
}

export function updateStatus(id: string, input: UpdateStatusInput): Promise<StatusUpdate> {
  return request(`/api/statuses/${id}`, {
    method: 'PUT',
    body: JSON.stringify(input),
  })
}

export function deleteStatus(id: string): Promise<void> {
  return request(`/api/statuses/${id}`, { method: 'DELETE' })
}

export function getTeams(): Promise<Team[]> {
  return request('/api/teams')
}

export function getTeamSummary(): Promise<TeamSummary> {
  return request('/api/team-summary')
}
