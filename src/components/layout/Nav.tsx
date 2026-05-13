'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const { scrollY } = useScroll()
  const borderOpacity = useTransform(scrollY, [0, 8], [0, 1])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  const links = [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services & Pricing' },
    { href: '/contact', label: 'Contact' },
  ]

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'rgba(245, 237, 221, 0.85)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
      }}
    >
      <motion.div
        style={{
          borderBottom: `1px solid rgba(221,208,181,${borderOpacity})`,
          transition: 'border-color 0.2s ease',
        }}
      >
        {/* Nav inner */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '20px 28px',
            maxWidth: 1180,
            margin: '0 auto',
          }}
        >
          {/* Brand */}
          <Link
            href="/"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.35rem',
              textDecoration: 'none',
              color: 'var(--ink)',
              display: 'inline-flex',
              alignItems: 'baseline',
              gap: '0.4em',
              letterSpacing: '-0.01em',
            }}
          >
            {/* Paw mark */}
            <span
              aria-hidden="true"
              style={{
                display: 'inline-block',
                width: 28,
                height: 28,
                background: 'var(--terracotta)',
                borderRadius: '50%',
                position: 'relative',
                transform: 'translateY(6px)',
                flexShrink: 0,
              }}
            >
              <span style={{ position: 'absolute', width: 8, height: 9, background: 'var(--terracotta)', borderRadius: '50%', left: 3, top: -5 }} />
              <span style={{ position: 'absolute', width: 8, height: 9, background: 'var(--terracotta)', borderRadius: '50%', right: 3, top: -5 }} />
              <span style={{ position: 'absolute', width: 6, height: 7, background: 'var(--terracotta)', borderRadius: '50%', left: 10, top: -3 }} />
              <span style={{ position: 'absolute', width: 6, height: 7, background: 'var(--terracotta)', borderRadius: '50%', right: 10, top: -3 }} />
            </span>
            Niamh&rsquo;s Pet Care
          </Link>

          {/* Desktop links */}
          <nav className="nav-desktop-links" aria-label="Main navigation">
            <ul style={{ display: 'flex', alignItems: 'center', gap: 36, listStyle: 'none', margin: 0, padding: 0 }}>
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    style={{
                      fontSize: '0.98rem',
                      textDecoration: 'none',
                      color: isActive(link.href) ? 'var(--terracotta-dark)' : 'var(--ink)',
                      padding: '6px 0',
                      position: 'relative',
                      display: 'inline-block',
                      transition: 'color 0.2s ease',
                    }}
                  >
                    {link.label}
                    {isActive(link.href) && (
                      <span
                        style={{
                          position: 'absolute',
                          left: 0,
                          right: 0,
                          bottom: -2,
                          height: 2,
                          background: 'var(--terracotta)',
                          borderRadius: 2,
                        }}
                      />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="nav-mobile-toggle"
            style={{
              background: 'transparent',
              border: 'none',
              width: 40,
              height: 40,
              cursor: 'pointer',
              padding: 0,
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 5,
            }}
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              style={{ display: 'block', width: 24, height: 2, background: 'var(--ink)', borderRadius: 1 }}
            />
            <motion.span
              animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
              style={{ display: 'block', width: 24, height: 2, background: 'var(--ink)', borderRadius: 1 }}
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              style={{ display: 'block', width: 24, height: 2, background: 'var(--ink)', borderRadius: 1 }}
            />
          </button>
        </div>
      </motion.div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{
              overflow: 'hidden',
              background: 'var(--paper)',
              borderTop: '1px solid var(--rule)',
            }}
          >
            <nav style={{ padding: '24px 28px 32px' }} aria-label="Mobile navigation">
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
                {links.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.6rem',
                        textDecoration: 'none',
                        color: isActive(link.href) ? 'var(--terracotta-dark)' : 'var(--ink)',
                      }}
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
