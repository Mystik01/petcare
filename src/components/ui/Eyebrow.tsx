import type { CSSProperties, ReactNode } from 'react'

interface EyebrowProps {
  children: ReactNode
  className?: string
  centered?: boolean
}

export function Eyebrow({ children, className = '', centered = false }: EyebrowProps) {
  const style: CSSProperties = {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.72rem',
    letterSpacing: '0.18em',
    textTransform: 'uppercase',
    color: 'var(--sage-dark)',
    marginBottom: '1rem',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.6em',
    ...(centered && { marginLeft: 'auto', marginRight: 'auto' }),
  }

  return (
    <span style={style} className={className}>
      <span
        style={{
          width: 28,
          height: 1,
          background: 'var(--sage-dark)',
          display: 'inline-block',
          flexShrink: 0,
        }}
        aria-hidden="true"
      />
      {children}
    </span>
  )
}
