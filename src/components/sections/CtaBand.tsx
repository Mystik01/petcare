'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'

interface CtaBandProps {
  heading: string
  lede: string
  ctaText: string
  ctaHref?: string
}

export function CtaBand({ heading, lede, ctaText, ctaHref = '/contact' }: CtaBandProps) {
  return (
    <section
      style={{
        background: 'var(--sage-dark)',
        color: 'var(--paper)',
        position: 'relative',
        overflow: 'hidden',
        padding: 'clamp(60px, 9vw, 120px) 0',
      }}
    >
      {/* Gradient overlays */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(circle at 20% 50%, rgba(193,106,74,0.25), transparent 50%),
            radial-gradient(circle at 80% 50%, rgba(193,106,74,0.18), transparent 50%)
          `,
          pointerEvents: 'none',
        }}
      />
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 28px', position: 'relative', textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 style={{ color: 'var(--paper)', marginBottom: 20 }}>{heading}</h2>
          <p style={{
            fontSize: 'clamp(1.05rem, 1.4vw, 1.25rem)',
            color: 'rgba(251,245,232,0.85)',
            maxWidth: '56ch',
            margin: '0 auto 32px',
            lineHeight: 1.6,
          }}>
            {lede}
          </p>
          <motion.div whileHover={{ y: -1 }} transition={{ duration: 0.15 }} style={{ display: 'inline-block' }}>
            <Link
              href={ctaHref}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6em',
                padding: '14px 26px',
                fontFamily: 'var(--font-body)',
                fontSize: '1rem',
                fontWeight: 500,
                borderRadius: 999,
                background: 'var(--terracotta)',
                color: 'var(--paper)',
                textDecoration: 'none',
                transition: 'background 0.2s ease',
                border: '1px solid transparent',
              }}
            >
              {ctaText}
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
