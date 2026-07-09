// Shared create/edit form built on ui/Select.tsx, ui/TextField.tsx,
// ui/TextArea.tsx, ui/Button.tsx, and lib/statusMeta.ts. Used by
// routes/_app.create.tsx and routes/_app.edit.$id.tsx.
import { useState } from 'react'
import type { StatusInput, StatusValue, Team } from '../../api/types'
import { cn } from '../../lib/cn'
import { STATUS_VALUES, statusMeta } from '../../lib/statusMeta'
import { Button } from '../ui/Button'
import { Select } from '../ui/Select'
import { TextArea } from '../ui/TextArea'
import { TextField } from '../ui/TextField'

const BODY_MIN_LENGTH = 10
const BODY_MAX_LENGTH = 500

export type StatusFormErrors = Partial<Record<keyof StatusInput, string>>

export interface StatusFormProps {
  teams: Team[]
  initialValues?: Partial<StatusInput>
  submitLabel: string
  isSubmitting: boolean
  serverErrors?: StatusFormErrors
  submitError?: string
  onSubmit: (input: StatusInput) => void
  onCancel: () => void
}

function todayIsoDate(): string {
  return new Date().toISOString().split('T')[0]
}

export function StatusForm({
  teams,
  initialValues,
  submitLabel,
  isSubmitting,
  serverErrors,
  submitError,
  onSubmit,
  onCancel,
}: StatusFormProps) {
  const [values, setValues] = useState<StatusInput>({
    teamId: initialValues?.teamId ?? '',
    project: initialValues?.project ?? '',
    status: initialValues?.status ?? 'on_track',
    body: initialValues?.body ?? '',
    blockers: initialValues?.blockers ?? '',
    statusDate: initialValues?.statusDate ?? todayIsoDate(),
  })
  const [hasSubmitted, setHasSubmitted] = useState(false)

  const teamOptions = teams.map((team) => ({ value: team.id, label: team.name }))

  function validate(values: StatusInput): StatusFormErrors {
    const nextErrors: StatusFormErrors = {}

    if (!values.teamId) {
      nextErrors.teamId = 'Please select a team'
    }
    if (!values.project.trim()) {
      nextErrors.project = 'Project is required'
    }
    if (!values.body.trim()) {
      nextErrors.body = 'Update is required'
    } else if (values.body.trim().length < BODY_MIN_LENGTH) {
      nextErrors.body = `Update must be at least ${BODY_MIN_LENGTH} characters`
    } else if (values.body.length > BODY_MAX_LENGTH) {
      nextErrors.body = `Update must be ${BODY_MAX_LENGTH} characters or fewer`
    }
    if (!values.statusDate) {
      nextErrors.statusDate = 'Status date is required'
    }

    return nextErrors
  }

  // Only shown once the user has attempted a submit, so errors clear live as
  // each field is corrected instead of only re-evaluating on the next submit.
  const errors = hasSubmitted ? validate(values) : {}

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setHasSubmitted(true)
    if (Object.keys(validate(values)).length > 0) return

    onSubmit({
      ...values,
      project: values.project.trim(),
      body: values.body.trim(),
      blockers: values.blockers?.trim() ? values.blockers.trim() : null,
    })
  }

  function fieldError(field: keyof StatusInput): string | undefined {
    return errors[field] ?? serverErrors?.[field]
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {submitError && (
        <div className="rounded-lg border border-danger-200 bg-danger-50 px-4 py-3 text-sm text-danger-700">
          {submitError}
        </div>
      )}

      <Select
        label="Team"
        required
        value={values.teamId}
        onChange={(e) => setValues({ ...values, teamId: e.target.value })}
        options={teamOptions}
        placeholder="Select a team"
        error={fieldError('teamId')}
      />

      <TextField
        label="Project"
        required
        value={values.project}
        onChange={(e) => setValues({ ...values, project: e.target.value })}
        placeholder="e.g. Dashboard Redesign"
        error={fieldError('project')}
      />

      <fieldset>
        <legend className="block text-neutral-900 mb-3">
          Status <span className="text-danger-500">*</span>
        </legend>
        <div className="grid grid-cols-2 gap-3">
          {STATUS_VALUES.map((status) => (
            <label
              key={status}
              className={cn(
                'flex items-center justify-center px-4 py-3 rounded-lg border-2 cursor-pointer transition-all',
                values.status === status
                  ? 'border-primary-600 bg-primary-50'
                  : 'border-neutral-200 bg-white hover:border-neutral-300',
              )}
            >
              <input
                type="radio"
                name="status"
                value={status}
                checked={values.status === status}
                onChange={(e) => setValues({ ...values, status: e.target.value as StatusValue })}
                className="sr-only"
              />
              <span className={values.status === status ? 'text-primary-700' : 'text-neutral-700'}>
                {statusMeta[status].label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <TextArea
        label="Update"
        required
        rows={4}
        minLength={BODY_MIN_LENGTH}
        maxLength={BODY_MAX_LENGTH}
        value={values.body}
        onChange={(e) => setValues({ ...values, body: e.target.value })}
        placeholder="What have you been working on?"
        error={fieldError('body')}
        hint={`${values.body.length}/${BODY_MAX_LENGTH}`}
      />

      <TextArea
        label="Blockers"
        rows={3}
        value={values.blockers ?? ''}
        onChange={(e) => setValues({ ...values, blockers: e.target.value })}
        placeholder="Any blockers or dependencies?"
        error={fieldError('blockers')}
      />

      <TextField
        label="Status Date"
        type="date"
        required
        value={values.statusDate}
        onChange={(e) => setValues({ ...values, statusDate: e.target.value })}
        error={fieldError('statusDate')}
      />

      <div className="flex items-center gap-3 pt-4">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving…' : submitLabel}
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel} disabled={isSubmitting}>
          Cancel
        </Button>
      </div>
    </form>
  )
}
