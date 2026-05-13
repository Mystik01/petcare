'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { staggerContainer, staggerItem } from '@/components/ui/RevealWrapper'

interface ServiceItem {
  number: string
  name: string
  tag?: string | null
  description: string
  priceFrom: string
  priceUnit: string
  ctaText: string
  ctaHref?: string | null
}

interface ServicesPreviewProps {
  eyebrow: string
  heading: string
  intro: string
  services: ServiceItem[]
}

const icons = {
  paw: (
    <svg viewBox="0 0 64 64" width={44} height={44} fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx={32} cy={42} rx={14} ry={11} />
      <ellipse cx={14} cy={26} rx={5} ry={7} />
      <ellipse cx={24} cy={18} rx={5} ry={7} />
      <ellipse cx={40} cy={18} rx={5} ry={7} />
      <ellipse cx={50} cy={26} rx={5} ry={7} />
    </svg>
  ),
  house: (
    <svg viewBox="0 0 64 64" width={44} height={44} fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 30 L32 12 L54 30 L54 52 L10 52 Z" />
      <path d="M26 52 L26 38 L38 38 L38 52" />
      <circle cx={44} cy={22} r={2.5} fill="currentColor" />
    </svg>
  ),
  clock: (
    <svg viewBox="0 0 64 64" width={44} height={44} fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
      <circle cx={32} cy={32} r={20} />
      <path d="M32 20 L32 32 L42 38" />
    </svg>
  ),
}

const serviceIcons = [icons.paw, icons.house, icons.clock]

export function ServicesPreview({ eyebrow, heading, intro, services }: ServicesPreviewProps) {
  return (
    <section
      style={{
        background: 'var(--paper)',
        borderTop: '1px solid var(--rule)',
        borderBottom: '1px solid var(--rule)',
        padding: 'clamp(60px, 9vw, 120px) 0',
      }}
    >
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 28px' }}>
        {/* Section head */}
        <div className="section-head" style={{ marginBottom: 60 }}>
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 style={{ margin: 0 }}>{heading}</h2>
          </div>
          <p style={{ color: 'var(--ink-muted)', margin: 0 }}>{intro}</p>
        </div>

        {/* Cards */}
        <motion.div
          className="service-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
        >
          {services.map((service, i) => {
            const isFeature = i === 1
            return (
              <motion.article
                key={i}
                variants={staggerItem}
                whileHover={{ y: -6, boxShadow: 'var(--shadow-card)' }}
                transition={{ duration: 0.25 }}
                style={{
                  position: 'relative',
                  background: isFeature ? 'var(--sage-dark)' : 'var(--cream)',
                  border: `1px solid ${isFeature ? 'var(--sage-dark)' : 'var(--rule)'}`,
                  borderRadius: 'var(--radius)',
                  padding: '36px 32px 30px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  color: isFeature ? 'var(--paper)' : 'var(--ink)',
                }}
              >
                {/* Card number */}
                <div
                  style={{
                    position: 'absolute',
                    top: 24,
                    right: 26,
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.78rem',
                    letterSpacing: '0.08em',
                    color: isFeature ? 'var(--sage-soft)' : 'var(--ink-soft)',
                  }}
                >
                  {service.number}
                </div>

                {/* Icon */}
                <div style={{ color: isFeature ? 'var(--terracotta-soft)' : 'var(--sage-dark)', marginBottom: 12 }}>
                  {serviceIcons[i % 3]}
                </div>

                {/* Name + tag */}
                <h3
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    marginBottom: 4,
                    color: isFeature ? 'var(--paper)' : 'var(--ink)',
                  }}
                >
                  {service.name}
                  {service.tag && (
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.65rem',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        padding: '4px 8px',
                        borderRadius: 4,
                        background: isFeature ? 'var(--terracotta)' : 'var(--sage-soft)',
                        color: isFeature ? 'var(--paper)' : 'var(--sage-dark)',
                        fontWeight: 500,
                      }}
                    >
                      {service.tag}
                    </span>
                  )}
                </h3>

                <p style={{ flex: 1, marginBottom: 18, color: isFeature ? 'rgba(251,245,232,0.78)' : 'var(--ink-muted)' }}>
                  {service.description}
                </p>

                {/* Price */}
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '2rem',
                    color: isFeature ? 'var(--paper)' : 'var(--terracotta-dark)',
                    lineHeight: 1,
                    margin: '8px 0 18px',
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: 6,
                  }}
                >
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: isFeature ? 'rgba(251,245,232,0.65)' : 'var(--ink-muted)' }}>
                    From
                  </span>
                  {service.priceFrom}
                  <small style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', fontStyle: 'italic', color: isFeature ? 'rgba(251,245,232,0.7)' : 'var(--ink-muted)' }}>
                    {service.priceUnit}
                  </small>
                </div>

                {/* CTA */}
                <Link
                  href={service.ctaHref || '/services'}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.6em',
                    fontFamily: 'var(--font-body)',
                    fontSize: '1rem',
                    fontWeight: 500,
                    color: isFeature ? 'var(--paper)' : 'var(--ink)',
                    textDecoration: 'none',
                  }}
                >
                  {service.ctaText}{' '}
                  <motion.span whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>→</motion.span>
                </Link>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
