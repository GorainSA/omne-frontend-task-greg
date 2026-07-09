// Empty-state block. Used by routes/_app.team.tsx and
// routes/_app.my-updates.tsx.
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

export interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description: string
  action?: ReactNode
}

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 bg-white border border-neutral-200 rounded-lg">
      <div className="w-32 h-32 mb-6 bg-neutral-100 rounded-full flex items-center justify-center">
        <Icon className="w-16 h-16 text-neutral-400" />
      </div>
      <h3 className="text-neutral-900 mb-2 font-medium">{title}</h3>
      <p className="text-neutral-600 mb-6 text-center max-w-sm">{description}</p>
      {action}
    </div>
  )
}
