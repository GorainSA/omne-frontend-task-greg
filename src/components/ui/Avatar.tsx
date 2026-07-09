import { useState } from 'react'
import { tv, type VariantProps } from 'tailwind-variants'

// Renders initials as a fallback whenever `src` is omitted or the image
// fails to load. Used by StatusCard.tsx (real avatar URLs) and
// TeamMembersTable.tsx (no avatar field, always initials).
const avatarImg = tv({
  base: 'rounded-full object-cover shrink-0',
  variants: {
    size: {
      sm: 'w-8 h-8',
      md: 'w-10 h-10',
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

const avatarFallback = tv({
  base: 'rounded-full bg-primary-100 text-primary-700 flex items-center justify-center shrink-0 font-medium select-none',
  variants: {
    size: {
      sm: 'w-8 h-8 text-xs',
      md: 'w-10 h-10 text-sm',
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

function initials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export interface AvatarProps extends VariantProps<typeof avatarImg> {
  /** Omit src to render an initials placeholder directly without attempting an image load. */
  src?: string
  name: string
  className?: string
}

export function Avatar({ src, name, size, className }: AvatarProps) {
  const [imgError, setImgError] = useState(false)

  if (!src || imgError) {
    return (
      <div className={avatarFallback({ size, className })} aria-label={name}>
        {initials(name)}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={name}
      className={avatarImg({ size, className })}
      onError={() => setImgError(true)}
    />
  )
}
