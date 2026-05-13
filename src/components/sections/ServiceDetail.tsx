'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'

interface PriceRow { label: string; sublabel?: string | null; price: string }
interface IncludeItem { item: string }

interface ServiceDetailProps {
  badge: string
  heading: string
  lede: string
  includes: IncludeItem[]
  prices: PriceRow[]
  ctaText: string
  isFeature?: boolean
  reversed?: boolean
  id?: string
}

export function ServiceDetail({ badge, heading, lede, includes, prices, ctaText, isFeature = false, reversed = false, id }: ServiceDetailProps) {
  const textContent = (
    <div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--terracotta-dark)', marginBottom: 16 }}>
        {badge}
      </div>
      <h2 style={{ marginBottom: 16 }}>{heading}</h2>
      <p style={{ fontSize: 'clamp(1.05rem, 1.4vw, 1.25rem)', color: 'var(--ink-muted)', maxWidth: '56ch', lineHeight: 1.6, marginBottom: 32 }}>
        {lede}
      </p>
      <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
        {includes.map((inc, i) => (
          <li
            key={i}
            style={{
              padding: '14px 0 14px 32px',
              borderBottom: i < includes.length - 1 ? '1px solid var(--rule)' : 'none',
              position: 'relative',
              color: 'var(--ink-muted)',
            }}
          >
            <span
              style={{
                position: 'absolute',
                left: 0,
                top: 22,
                width: 14,
                height: 14,
                borderRadius: '50%',
                background: 'var(--sage-soft)',
                border: '2px solid var(--sage-dark)',
              }}
            />
            {inc.item}
          </li>
        ))}
      </ul>
    </div>
  )

  const pricingCard = (
    <aside
      style={{
        background: isFeature ? 'var(--ink)' : 'var(--paper)',
        color: isFeature ? 'var(--paper)' : 'var(--ink)',
        border: `1px solid ${isFeature ? 'var(--ink)' : 'var(--rule)'}`,
        borderRadius: 'var(--radius)',
        padding: 32,
        boxShadow: 'var(--shadow-card)',
        position: 'sticky',
        top: 96,
      }}
    >
      <div style={{ marginBottom: 8 }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: isFeature ? 'var(--terracotta-soft)' : 'var(--sage-dark)', display: 'inline-flex', alignItems: 'center', gap: '0.6em', marginBottom: '1rem' }}>
          <span style={{ width: 28, height: 1, background: isFeature ? 'var(--terracotta-soft)' : 'var(--sage-dark)', display: 'inline-block' }} />
          Pricing
        </span>
        <h3 style={{ margin: '4px 0 0', color: isFeature ? 'var(--paper)' : 'var(--ink)' }}>{heading}</h3>
      </div>

      <ul style={{ listStyle: 'none', margin: '20px 0 24px', padding: 0, display: 'flex', flexDirection: 'column' }}>
        {prices.map((row, i) => (
          <li
            key={i}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '16px 0',
              borderBottom: i < prices.length - 1 ? `1px solid ${isFeature ? 'rgba(251,245,232,0.15)' : 'var(--rule)'}` : 'none',
              gap: 16,
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <strong style={{ fontWeight: 500, fontFamily: 'var(--font-body)', color: isFeature ? 'var(--paper)' : 'var(--ink)' }}>{row.label}</strong>
              {row.sublabel && (
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: isFeature ? 'rgba(251,245,232,0.6)' : 'var(--ink-muted)', letterSpacing: '0.04em' }}>
                  {row.sublabel}
                </span>
              )}
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.7rem', color: isFeature ? 'var(--terracotta-soft)' : 'var(--terracotta-dark)', lineHeight: 1, whiteSpace: 'nowrap' }}>
              {row.price}
            </div>
          </li>
        ))}
      </ul>

      <Link
        href="/contact"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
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
          width: '100%',
          boxSizing: 'border-box',
        }}
      >
        {ctaText}
      </Link>
    </aside>
  )

  return (
    <section
      id={id}
      style={{
        padding: 'clamp(60px, 8vw, 100px) 0',
        background: isFeature ? 'var(--paper)' : 'transparent',
      }}
    >
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 28px' }}>
        <div className={`service-detail-grid${reversed ? ' reversed' : ''}`}>
          {reversed ? (
            <>
              {pricingCard}
              {textContent}
            </>
          ) : (
            <>
              {textContent}
              {pricingCard}
            </>
          )}
        </div>
      </div>
    </section>
  )
}
