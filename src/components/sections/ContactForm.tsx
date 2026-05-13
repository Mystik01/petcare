'use client'
import { useState } from 'react'
import type { FormEvent, FocusEvent, FocusEventHandler, ChangeEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

type ServiceType = 'walking' | 'sitting' | 'visits' | 'other'

interface FormData {
  name: string
  email: string
  phone: string
  service: ServiceType | ''
  postcode: string
  dates: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  service?: string
  message?: string
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    service: '',
    postcode: '',
    dates: '',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [serverError, setServerError] = useState('')

  const validate = (): boolean => {
    const newErrors: FormErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Please tell me your name.'
    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = 'A valid email so I can reply.'
    if (!formData.service) newErrors.service = 'Which service are you after?'
    if (formData.message.trim().length < 10)
      newErrors.message = 'A few more details would help (10+ chars).'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    setServerError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Something went wrong')
      setSubmitted(true)
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Failed to send. Please try emailing directly.')
    } finally {
      setSubmitting(false)
    }
  }

  const field = (name: keyof FormErrors) => ({
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '1rem',
      padding: '14px 16px',
      background: 'var(--paper)',
      border: `1px solid ${errors[name] ? 'var(--terracotta-dark)' : 'var(--rule)'}`,
      borderRadius: 'var(--radius-sm)',
      color: 'var(--ink)',
      width: '100%',
      transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
      outline: 'none',
    },
    onFocus: (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      e.target.style.borderColor = 'var(--sage-dark)'
      e.target.style.boxShadow = '0 0 0 3px rgba(139,156,122,0.25)'
    },
    onBlur: (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      e.target.style.borderColor = errors[name] ? 'var(--terracotta-dark)' : 'var(--rule)'
      e.target.style.boxShadow = 'none'
    },
  })

  const labelStyle = {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.72rem',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.16em',
    color: 'var(--sage-dark)',
  }

  const fieldWrapper = { display: 'flex', flexDirection: 'column' as const, gap: 8, marginBottom: 22 }

  const services: { value: ServiceType; label: string }[] = [
    { value: 'walking', label: 'Dog walking' },
    { value: 'sitting', label: 'Pet sitting (overnight)' },
    { value: 'visits', label: 'Pet visits' },
    { value: 'other', label: "Not sure yet" },
  ]

  return (
    <div
      style={{
        background: 'var(--paper)',
        border: '1px solid var(--rule)',
        borderRadius: 'var(--radius)',
        padding: 'clamp(28px, 4vw, 48px)',
        position: 'relative',
      }}
    >
      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              background: 'var(--sage-soft)',
              border: '1px solid var(--sage-dark)',
              borderRadius: 'var(--radius-sm)',
              padding: '22px 24px',
              marginBottom: 24,
              display: 'flex',
              alignItems: 'center',
              gap: 18,
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: '50%',
                background: 'var(--sage-dark)',
                color: 'var(--paper)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <svg viewBox="0 0 32 32" width={36} height={36} fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 17 L13 24 L27 8" />
              </svg>
            </div>
            <div>
              <h3 style={{ margin: '0 0 4px', fontSize: '1.2rem' }}>Got it — thank you.</h3>
              <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--ink-muted)' }}>
                I&rsquo;ll come back to you within a day.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!submitted && (
        <form onSubmit={handleSubmit} noValidate>
          {/* Name */}
          <div style={fieldWrapper}>
            <label style={labelStyle}>Your name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Sam Reynolds"
              {...field('name')}
            />
            {errors.name && <p style={{ color: 'var(--terracotta-dark)', fontSize: '0.85rem', margin: 0 }}>{errors.name}</p>}
          </div>

          {/* Email + Phone row */}
          <div className="field-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
            <div style={fieldWrapper}>
              <label style={labelStyle}>Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, email: e.target.value })}
                placeholder="you@example.com"
                {...field('email')}
              />
              {errors.email && <p style={{ color: 'var(--terracotta-dark)', fontSize: '0.85rem', margin: 0 }}>{errors.email}</p>}
            </div>
            <div style={fieldWrapper}>
              <label style={labelStyle}>Phone (optional)</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="07…"
                style={field('name').style}
                onFocus={field('name').onFocus}
                onBlur={field('name').onBlur}
              />
            </div>
          </div>

          {/* Service */}
          <div style={fieldWrapper}>
            <label style={labelStyle}>Which service?</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 4 }} className="radio-grid">
              {services.map((svc) => (
                <label
                  key={svc.value}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '14px 18px',
                    border: `1px solid ${formData.service === svc.value ? 'var(--terracotta)' : 'var(--rule)'}`,
                    borderRadius: 'var(--radius-sm)',
                    background: formData.service === svc.value ? 'var(--terracotta-soft)' : 'var(--cream)',
                    cursor: 'pointer',
                    transition: 'border-color 0.15s ease, background 0.15s ease',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.95rem',
                    color: 'var(--ink-muted)',
                  }}
                >
                  <input
                    type="radio"
                    name="service"
                    value={svc.value}
                    checked={formData.service === svc.value}
                    onChange={() => setFormData({ ...formData, service: svc.value })}
                    style={{ accentColor: 'var(--terracotta)', margin: 0 }}
                  />
                  {svc.label}
                </label>
              ))}
            </div>
            {errors.service && <p style={{ color: 'var(--terracotta-dark)', fontSize: '0.85rem', margin: 0 }}>{errors.service}</p>}
          </div>

          {/* Postcode + Dates */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }} className="field-row">
            <div style={fieldWrapper}>
              <label style={labelStyle}>Postcode</label>
              <input
                type="text"
                value={formData.postcode}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, postcode: e.target.value })}
                placeholder="GU34…"
                style={field('name').style}
                onFocus={field('name').onFocus}
                onBlur={field('name').onBlur}
              />
            </div>
            <div style={fieldWrapper}>
              <label style={labelStyle}>Dates (if known)</label>
              <input
                type="text"
                value={formData.dates}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, dates: e.target.value })}
                placeholder="e.g. weekdays, or 12–19 Aug"
                style={field('name').style}
                onFocus={field('name').onFocus}
                onBlur={field('name').onBlur}
              />
            </div>
          </div>

          {/* Message */}
          <div style={fieldWrapper}>
            <label style={labelStyle}>A bit about your pet(s)</label>
            <textarea
              value={formData.message}
              onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Their names, species, ages, any quirks, what you'd like help with…"
              rows={5}
              style={{ ...field('message').style, resize: 'vertical', minHeight: 140 }}
              onFocus={field('message').onFocus as FocusEventHandler<HTMLTextAreaElement>}
              onBlur={field('message').onBlur as FocusEventHandler<HTMLTextAreaElement>}
            />
            {errors.message && <p style={{ color: 'var(--terracotta-dark)', fontSize: '0.85rem', margin: 0 }}>{errors.message}</p>}
          </div>

          {serverError && (
            <p style={{ color: 'var(--terracotta-dark)', marginBottom: 16 }}>{serverError}</p>
          )}

          <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
            <motion.button
              type="submit"
              disabled={submitting}
              whileHover={{ y: -1, backgroundColor: 'var(--terracotta-dark)' }}
              transition={{ duration: 0.15 }}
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
                border: '1px solid transparent',
                cursor: submitting ? 'wait' : 'pointer',
                opacity: submitting ? 0.7 : 1,
              }}
            >
              {submitting ? 'Sending…' : 'Send message'}
            </motion.button>
            <p style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', margin: 0, flex: 1, minWidth: 200 }}>
              No spam — I&rsquo;ll only ever email you back about your booking.
            </p>
          </div>
        </form>
      )}
    </div>
  )
}
