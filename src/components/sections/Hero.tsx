'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { PhotoSlot } from '@/components/ui/PhotoSlot'
import { Eyebrow } from '@/components/ui/Eyebrow'

interface Stat { number: string; label: string }
interface MediaObject { url?: string | null; alt?: string | null; width?: number | null; height?: number | null; sizes?: Record<string, { url?: string | null } | null> | null }

interface HeroProps {
  eyebrow: string
  lede: string
  ctaPrimaryText: string
  ctaGhostText: string
  stats: Stat[]
  heroImage?: MediaObject | null
  stampText?: string
  stampCore?: string
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export function Hero({ eyebrow, lede, ctaPrimaryText, ctaGhostText, stats, heroImage, stampText, stampCore }: HeroProps) {
  return (
    <section style={{ padding: 'clamp(40px, 6vw, 80px) 0 clamp(60px, 8vw, 100px)' }}>
      <div
        style={{ maxWidth: 1180, margin: '0 auto', padding: '0 28px' }}
        className="hero-inner-grid"
      >
        {/* Left column */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item}>
            <Eyebrow>{eyebrow}</Eyebrow>
          </motion.div>

          <motion.h1
            variants={item}
            style={{ fontFamily: 'var(--font-display)', marginBottom: '0.5em' }}
          >
            Pet care from someone<br />
            who&rsquo;ll treat them<br />
            <em style={{ fontStyle: 'italic', color: 'var(--terracotta-dark)' }}>like her own.</em>
          </motion.h1>

          <motion.p
            variants={item}
            style={{
              fontSize: 'clamp(1.05rem, 1.4vw, 1.25rem)',
              color: 'var(--ink-muted)',
              maxWidth: '56ch',
              lineHeight: 1.6,
              marginBottom: 0,
            }}
          >
            {lede}
          </motion.p>

          <motion.div
            variants={item}
            style={{ display: 'flex', gap: 18, flexWrap: 'wrap', margin: '36px 0 48px', alignItems: 'center' }}
          >
            <motion.div whileHover={{ y: -1 }} transition={{ duration: 0.15 }}>
              <Link
                href="/contact"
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
                {ctaPrimaryText}
              </Link>
            </motion.div>
            <Link
              href="/services"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6em',
                fontFamily: 'var(--font-body)',
                fontSize: '1rem',
                fontWeight: 500,
                color: 'var(--ink)',
                textDecoration: 'none',
              }}
            >
              {ctaGhostText}{' '}
              <motion.span whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>→</motion.span>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={item}
            style={{ display: 'flex', alignItems: 'center', gap: 22, flexWrap: 'wrap' }}
          >
            {stats.map((stat, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
                {i > 0 && (
                  <div style={{ width: 1, height: 44, background: 'var(--rule)' }} aria-hidden="true" />
                )}
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', lineHeight: 1, color: 'var(--terracotta-dark)' }}>
                    {stat.number}
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.08em', color: 'var(--ink-muted)', lineHeight: 1.45, marginTop: 6, textTransform: 'uppercase' }}>
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right column — photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          style={{ position: 'relative', aspectRatio: '4/5', maxWidth: 480, width: '100%', marginLeft: 'auto' }}
        >
          <motion.div
            style={{ position: 'absolute', inset: 0 }}
            initial={{ rotate: 1.5 }}
            whileHover={{ rotate: 0 }}
            transition={{ duration: 0.4 }}
          >
            <PhotoSlot
              media={heroImage}
              alt="Niamh with a dog on a sunny walk — portrait orientation, warm tones"
              style={{ position: 'absolute', inset: 0, height: '100%' }}
              priority
            />
          </motion.div>

          {/* Stamp badge */}
          {stampText && (
            <div
              style={{
                position: 'absolute',
                top: -28,
                right: -28,
                width: 110,
                height: 110,
                transform: 'rotate(8deg)',
                zIndex: 2,
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  background: 'var(--sage-dark)',
                  borderRadius: '50%',
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                {/* Spinning text */}
                <svg
                  viewBox="0 0 110 110"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    animation: 'spin 30s linear infinite',
                  }}
                >
                  <defs>
                    <path id="circle-path" d="M 55,55 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
                  </defs>
                  <text fill="var(--paper)" style={{ fontFamily: 'var(--font-mono)', fontSize: 8, letterSpacing: '0.18em' }}>
                    <textPath href="#circle-path">{stampText} {stampText}</textPath>
                  </text>
                </svg>
                {/* Core */}
                <div
                  style={{
                    width: 60,
                    height: 60,
                    background: 'var(--paper)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.78rem',
                    lineHeight: 1.05,
                    textAlign: 'center',
                    color: 'var(--ink)',
                    border: '2px dashed var(--sage-soft)',
                    position: 'relative',
                    zIndex: 1,
                    padding: 4,
                  }}
                >
                  {stampCore || 'Free meet & greet'}
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
