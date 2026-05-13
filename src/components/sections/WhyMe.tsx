'use client'
import { motion } from 'framer-motion'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { staggerContainer, staggerItem } from '@/components/ui/RevealWrapper'

interface WhyCard { number: string; heading: string; body: string }

interface WhyMeProps {
  eyebrow: string
  heading: string
  intro: string
  cards: WhyCard[]
}

export function WhyMe({ eyebrow, heading, intro, cards }: WhyMeProps) {
  return (
    <section style={{ padding: 'clamp(60px, 9vw, 120px) 0' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 28px' }}>
        <div className="section-head" style={{ marginBottom: 60 }}>
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 style={{ margin: 0 }}>{heading}</h2>
          </div>
          <p style={{ color: 'var(--ink-muted)', margin: 0 }}>{intro}</p>
        </div>

        <motion.div
          className="why-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
        >
          {cards.map((card, i) => (
            <motion.div
              key={i}
              variants={staggerItem}
              whileHover={{ y: -4, boxShadow: 'var(--shadow-card)' }}
              transition={{ duration: 0.25 }}
              style={{
                padding: '32px 28px',
                background: 'var(--paper)',
                border: '1px solid var(--rule)',
                borderRadius: 'var(--radius)',
              }}
            >
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: 'var(--terracotta)', marginBottom: 18 }}>
                {card.number}
              </div>
              <h3 style={{ marginBottom: 10 }}>{card.heading}</h3>
              <p style={{ color: 'var(--ink-muted)', margin: 0 }}>{card.body}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
