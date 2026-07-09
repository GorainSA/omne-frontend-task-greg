import { ApiError } from '../api/client'
import type { StatusFormErrors } from '../components/status/StatusForm'

interface MutationErrorState {
  isError: boolean
  error: Error | null
}

interface StatusFormErrorProps {
  serverErrors?: StatusFormErrors
  submitError?: string
}

/** Maps a create/update status mutation's error state to `StatusForm`'s
 * `serverErrors`/`submitError` props: field-level validation errors from the
 * API's `ApiError.details` become inline field errors, anything else
 * (network failure, random 500, etc.) becomes a generic banner message. */
export function getStatusFormErrorProps(
  mutation: MutationErrorState,
  fallbackMessage: string,
): StatusFormErrorProps {
  const details = mutation.error instanceof ApiError ? mutation.error.details : undefined

  return {
    serverErrors: details,
    submitError: mutation.isError && !details ? fallbackMessage : undefined,
  }
}
