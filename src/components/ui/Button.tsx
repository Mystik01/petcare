'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'ghost' | 'secondary'

interface ButtonProps {
  href?: string
  onClick?: () => void
  variant?: ButtonVariant
  children: ReactNode
  className?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  fullWidth?: boolean
}

const base: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.6em',
  padding: '14px 26px',
  fontFamily: 'var(--font-body)',
  fontSize: '1rem',
  fontWeight: 500,
  borderRadius: 999,
  border: '1px solid transparent',
  cursor: 'pointer',
  textDecoration: 'none',
  whiteSpace: 'nowrap',
  transition: 'background 0.2s ease, color 0.2s ease, border-color 0.2s ease',
}

const variants: Record<ButtonVariant, CSSProperties> = {
  primary: {
    background: 'var(--terracotta)',
    color: 'var(--paper)',
  },
  ghost: {
    background: 'transparent',
    color: 'var(--ink)',
    padding: '14px 0',
    border: 'none',
  },
  secondary: {
    background: 'transparent',
    color: 'var(--ink)',
    borderColor: 'var(--ink)',
  },
}

export function Button({
  href,
  onClick,
  variant = 'primary',
  children,
  className,
  type = 'button',
  disabled,
  fullWidth,
}: ButtonProps) {
  const style: CSSProperties = {
    ...base,
    ...variants[variant],
    ...(fullWidth && { width: '100%', justifyContent: 'center' }),
  }

  const content = (
    <>
      {children}
      {variant === 'ghost' && (
        <motion.span
          style={{ display: 'inline-block' }}
          whileHover={{ x: 4 }}
          transition={{ duration: 0.2 }}
        >
          →
        </motion.span>
      )}
    </>
  )

  const motionProps = {
    style,
    className,
    whileHover: variant === 'primary'
      ? { backgroundColor: 'var(--terracotta-dark)', y: -1 }
      : variant === 'secondary'
      ? { backgroundColor: 'var(--ink)', color: 'var(--paper)' }
      : {},
    transition: { duration: 0.15 },
  }

  if (href) {
    return (
      <motion.div style={{ display: 'inline-block' }}>
        <Link href={href} style={style} className={className}>
          {content}
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      {...motionProps}
    >
      {content}
    </motion.button>
  )
}
