// Loading placeholder block, used across routes for isPending states.
import { cn } from '../../lib/cn'

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('animate-pulse rounded-lg bg-neutral-200', className)} />
}
