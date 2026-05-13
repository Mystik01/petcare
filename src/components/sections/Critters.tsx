'use client'
import { motion } from 'framer-motion'
import { Eyebrow } from '@/components/ui/Eyebrow'

interface CritterItem { name: string; note: string }

interface CrittersProps {
  eyebrow: string
  heading: string
  intro: string
  items: CritterItem[]
}

export function Critters({ eyebrow, heading, intro, items }: CrittersProps) {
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
        <div className="section-head" style={{ marginBottom: 60 }}>
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 style={{ margin: 0 }}>{heading}</h2>
          </div>
          <p style={{ color: 'var(--ink-muted)', margin: 0 }}>{intro}</p>
        </div>

        <ul
          className="critter-list"
          style={{
            listStyle: 'none',
            margin: 0,
            padding: 0,
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            borderTop: '1px solid var(--rule)',
            borderLeft: '1px solid var(--rule)',
          }}
        >
          {items.map((item, i) => {
            const isLast = i === items.length - 1
            return (
              <motion.li
                key={i}
                whileHover={{
                  backgroundColor: isLast ? 'var(--terracotta)' : 'var(--cream)',
                  color: isLast ? 'var(--paper)' : 'var(--ink)',
                }}
                transition={{ duration: 0.2 }}
                style={{
                  padding: '28px 24px',
                  borderBottom: '1px solid var(--rule)',
                  borderRight: '1px solid var(--rule)',
                  background: isLast ? 'var(--terracotta-soft)' : 'var(--paper)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 4,
                  cursor: 'default',
                }}
              >
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.4rem, 2vw, 1.8rem)', lineHeight: 1.1 }}>
                  {item.name}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.06em', color: isLast ? 'var(--terracotta-dark)' : 'var(--ink-muted)', textTransform: 'uppercase' }}>
                  {item.note}
                </span>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
