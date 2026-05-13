import Image from 'next/image'
import type { CSSProperties } from 'react'

interface MediaObject {
  url?: string | null
  alt?: string | null
  width?: number | null
  height?: number | null
  sizes?: {
    hero?: { url?: string | null } | null
    card?: { url?: string | null } | null
  } | null
}

interface PhotoSlotProps {
  media?: MediaObject | null
  alt?: string
  caption?: string
  style?: CSSProperties
  className?: string
  sizes?: string
  priority?: boolean
}

const placeholderStyle: CSSProperties = {
  position: 'relative',
  borderRadius: 'var(--radius)',
  overflow: 'hidden',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  color: 'var(--ink-soft)',
  fontFamily: 'var(--font-mono)',
  fontSize: '0.78rem',
  letterSpacing: '0.04em',
  padding: '24px',
  border: '1px solid var(--rule)',
  background: `repeating-linear-gradient(
    135deg,
    var(--paper-soft) 0,
    var(--paper-soft) 14px,
    var(--rule-soft) 14px,
    var(--rule-soft) 28px
  )`,
}

export function PhotoSlot({
  media,
  alt,
  caption,
  style,
  className,
  sizes = '(max-width: 980px) 100vw, 50vw',
  priority = false,
}: PhotoSlotProps) {
  const mergedStyle: CSSProperties = {
    ...placeholderStyle,
    ...style,
  }

  if (!media?.url) {
    return (
      <div style={mergedStyle} className={className}>
        <span
          style={{
            background: 'var(--paper)',
            padding: '6px 12px',
            borderRadius: 4,
            border: '1px solid var(--rule)',
            position: 'relative',
            zIndex: 1,
            maxWidth: '80%',
            lineHeight: 1.5,
          }}
        >
          {alt || caption || 'Photo placeholder'}
        </span>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, transparent 50%, rgba(42,34,24,0.05))',
            pointerEvents: 'none',
          }}
        />
      </div>
    )
  }

  return (
    <div
      style={{ ...style, position: 'relative', overflow: 'hidden', borderRadius: 'var(--radius)' }}
      className={className}
    >
      <Image
        src={media.sizes?.hero?.url || media.sizes?.card?.url || media.url}
        alt={media.alt || alt || ''}
        fill
        sizes={sizes}
        priority={priority}
        style={{ objectFit: 'cover' }}
      />
    </div>
  )
}
