'use client'
import { motion } from 'framer-motion'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { PhotoSlot } from '@/components/ui/PhotoSlot'
import Link from 'next/link'

interface MediaObject { url?: string | null; alt?: string | null; width?: number | null; height?: number | null; sizes?: Record<string, { url?: string | null } | null> | null }

interface AboutSectionProps {
  eyebrow: string
  heading: string
  lede: string
  bodyText?: string
  signature: string
  ctaText: string
  mainImage?: MediaObject | null
  smallImage?: MediaObject | null
}

export function AboutSection({ eyebrow, heading, lede, bodyText, signature, ctaText, mainImage, smallImage }: AboutSectionProps) {
  return (
    <section style={{ background: 'var(--cream)', padding: 'clamp(60px, 9vw, 120px) 0' }} id="about">
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 28px' }}>
        <div className="about-grid">
          {/* Photo collage */}
          <motion.aside
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'relative',
              aspectRatio: '4/5',
            }}
          >
            <PhotoSlot
              media={mainImage}
              alt="Portrait of Niamh outdoors with an animal — warm, natural light, looking happy"
              style={{ position: 'absolute', inset: 0, height: '100%' }}
            />
            {/* Overlaid small photo */}
            <motion.div
              initial={{ rotate: 3 }}
              whileHover={{ rotate: 0 }}
              transition={{ duration: 0.3 }}
              style={{
                position: 'absolute',
                bottom: 0,
                right: 0,
                width: '50%',
                aspectRatio: '1/1',
                zIndex: 2,
                border: '4px solid var(--paper)',
                boxShadow: 'var(--shadow-card)',
                borderRadius: 'var(--radius)',
                transform: 'rotate(3deg)',
                overflow: 'hidden',
              }}
            >
              <PhotoSlot
                media={smallImage}
                alt="Small candid — with a cat, parrot, or pony"
                style={{ position: 'absolute', inset: 0, height: '100%', border: 'none', borderRadius: 0 }}
              />
            </motion.div>
            {/* Tape strip */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: -10,
                left: '30%',
                width: 80,
                height: 22,
                background: 'rgba(193,106,74,0.35)',
                transform: 'rotate(-4deg)',
                zIndex: 3,
                borderRadius: 1,
              }}
            />
          </motion.aside>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          >
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2>{heading}</h2>
            <p style={{ fontSize: 'clamp(1.05rem, 1.4vw, 1.25rem)', color: 'var(--ink-muted)', maxWidth: '56ch', lineHeight: 1.6 }}>
              {lede}
            </p>
            <p>
              Before pet care became a proper job, I spent a couple of years looking after a pair of horses for a family nearby. That&rsquo;s where I learned that good pet care isn&rsquo;t really about knowing every breed — it&rsquo;s about <em>paying attention</em>. Noticing when someone&rsquo;s off their food, when a paw&rsquo;s been licked one too many times, when the parrot is plotting.
            </p>
            <p>
              I look after everything. Dogs and cats are my bread and butter, but I&rsquo;ve happily cared for guinea pigs, rabbits, parrots, tortoises and yes — horses. If they breathe, eat and have a personality, we&rsquo;ll get along.
            </p>
            <p>
              I&rsquo;m based in <strong>Alton, Hampshire</strong> and I travel up to <strong>ten miles</strong> in any direction. Whether you&rsquo;re after a regular walking slot or a one-off stay while you&rsquo;re away, I&rsquo;d love to hear about your animals.
            </p>

            {/* Signature */}
            <p
              style={{
                fontFamily: 'var(--font-hand)',
                fontWeight: 500,
                color: 'var(--terracotta-dark)',
                fontSize: '2.4rem',
                lineHeight: 1,
                display: 'inline-block',
                transform: 'rotate(-3deg)',
                margin: '24px 0 32px',
              }}
            >
              {signature}
            </p>

            <br />
            <motion.div whileHover={{ y: -1 }} transition={{ duration: 0.15 }} style={{ display: 'inline-block' }}>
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
                  border: '1px solid var(--ink)',
                  color: 'var(--ink)',
                  textDecoration: 'none',
                  background: 'transparent',
                  transition: 'background 0.2s ease, color 0.2s ease',
                }}
              >
                {ctaText}
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
