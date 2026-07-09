// Metric tile for the team overview. Used by routes/_app.team.tsx.
import type { LucideIcon } from 'lucide-react'
import { tv } from 'tailwind-variants'

export type MetricVariant = 'primary' | 'success' | 'danger' | 'warning'

const iconWrap = tv({
  base: 'p-2 rounded-lg',
  variants: {
    variant: {
      primary: 'bg-primary-50',
      success: 'bg-success-50',
      danger: 'bg-danger-50',
      warning: 'bg-warning-50',
    },
  },
})

const iconColor = tv({
  base: 'w-5 h-5',
  variants: {
    variant: {
      primary: 'text-primary-600',
      success: 'text-success-600',
      danger: 'text-danger-600',
      warning: 'text-warning-600',
    },
  },
})

export interface MetricCardProps {
  label: string
  value: number
  subLabel: string
  icon: LucideIcon
  variant: MetricVariant
}

export function MetricCard({ label, value, subLabel, icon: Icon, variant }: MetricCardProps) {
  return (
    <div className="bg-white border border-neutral-200 rounded-lg p-6 hover:shadow-md transition-all duration-200">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-neutral-600">{label}</span>
        <div className={iconWrap({ variant })}>
          <Icon className={iconColor({ variant })} />
        </div>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-3xl text-neutral-900">{value}</span>
        <span className="text-sm text-neutral-500">{subLabel}</span>
      </div>
    </div>
  )
}
