'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Eyebrow } from '@/components/ui/Eyebrow'

interface FaqItem {
  question: string
  answer: string
}

interface FaqAccordionProps {
  items: FaqItem[]
}

function FaqItemComponent({ question, answer }: FaqItem) {
  const [open, setOpen] = useState(false)

  return (
    <div style={{ borderTop: '1px solid var(--rule)' }}>
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        style={{
          width: '100%',
          background: 'transparent',
          border: 'none',
          padding: '24px 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          textAlign: 'left',
          cursor: 'pointer',
          fontFamily: 'var(--font-display)',
          fontSize: '1.25rem',
          color: 'var(--ink)',
          letterSpacing: '-0.01em',
        }}
      >
        <span>{question}</span>
        <div
          style={{
            position: 'relative',
            flexShrink: 0,
            width: 18,
            height: 18,
          }}
        >
          <motion.span
            style={{
              position: 'absolute',
              background: 'var(--terracotta)',
              top: '50%',
              left: '50%',
              width: 18,
              height: 2,
              marginLeft: -9,
              marginTop: -1,
              display: 'block',
            }}
          />
          <motion.span
            animate={{ rotate: open ? 90 : 0, opacity: open ? 0 : 1 }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'absolute',
              background: 'var(--terracotta)',
              top: '50%',
              left: '50%',
              width: 2,
              height: 18,
              marginLeft: -1,
              marginTop: -9,
              display: 'block',
            }}
          />
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <p style={{ padding: '0 0 24px', color: 'var(--ink-muted)', maxWidth: '60ch', margin: 0 }}>
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  return (
    <div style={{ borderBottom: '1px solid var(--rule)' }}>
      {items.map((item, i) => (
        <FaqItemComponent key={i} question={item.question} answer={item.answer} />
      ))}
    </div>
  )
}
