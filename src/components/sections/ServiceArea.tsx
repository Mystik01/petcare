'use client'
import { motion } from 'framer-motion'
import { Eyebrow } from '@/components/ui/Eyebrow'
import Link from 'next/link'

interface ServiceAreaProps {
  eyebrow: string
  heading: string
  lede: string
  muted: string
}

export function ServiceArea({ eyebrow, heading, lede, muted }: ServiceAreaProps) {
  return (
    <section style={{ background: 'var(--cream)', padding: 'clamp(60px, 9vw, 120px) 0' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 28px' }}>
        <div className="area-grid">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2>{heading}</h2>
            <p style={{ fontSize: 'clamp(1.05rem, 1.4vw, 1.25rem)', color: 'var(--ink-muted)', maxWidth: '56ch', lineHeight: 1.6 }}>
              {lede}
            </p>
            <p style={{ color: 'var(--ink-muted)' }}>
              Not sure if you&rsquo;re in range? Drop your postcode in the{' '}
              <Link href="/contact" style={{ color: 'var(--terracotta-dark)' }}>contact form</Link>{' '}
              and I&rsquo;ll let you know.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            style={{
              borderRadius: 'var(--radius)',
              overflow: 'hidden',
              border: '1px solid var(--rule)',
              aspectRatio: '1/1',
              background: 'var(--paper)',
            }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 400 400" width="100%" height="100%">
              <defs>
                <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#DDD0B5" strokeWidth="0.5" opacity="0.6" />
                </pattern>
              </defs>
              <rect width="400" height="400" fill="#FBF5E8" />
              <rect width="400" height="400" fill="url(#grid)" />
              <path d="M0 240 C 120 220, 200 280, 400 200" stroke="#DDD0B5" strokeWidth="2.5" fill="none" />
              <path d="M80 0 C 90 120, 180 220, 220 400" stroke="#DDD0B5" strokeWidth="2.5" fill="none" />
              <path d="M0 80 C 140 100, 260 60, 400 140" stroke="#DDD0B5" strokeWidth="1.8" fill="none" />
              <circle cx="200" cy="200" r="150" fill="#8B9C7A" opacity="0.18" />
              <circle cx="200" cy="200" r="150" fill="none" stroke="#5F7050" strokeWidth="1.2" strokeDasharray="4 6" />
              <g transform="translate(200 200)">
                <circle r="9" fill="#C16A4A" />
                <circle r="14" fill="none" stroke="#C16A4A" strokeWidth="1.5" opacity="0.5" />
                <circle r="22" fill="none" stroke="#C16A4A" strokeWidth="1" opacity="0.3" />
              </g>
              <g fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#6B5D4B">
                <text x="208" y="196">ALTON</text>
                <text x="60" y="180">Bentley</text>
                <text x="250" y="120">Medstead</text>
                <text x="280" y="280">Selborne</text>
                <text x="100" y="300">Holybourne</text>
                <text x="290" y="220">Four Marks</text>
                <text x="120" y="120">Lower Froyle</text>
              </g>
              <g fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#5F7050" letterSpacing="2">
                <text x="200" y="372" textAnchor="middle">— 10 MILE RADIUS —</text>
              </g>
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
