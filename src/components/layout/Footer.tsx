import Link from 'next/link'

export function Footer() {
  return (
    <footer
      style={{
        background: 'var(--ink)',
        color: 'var(--paper)',
        padding: '80px 0 40px',
      }}
    >
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 28px' }}>
        <div
          style={{
            marginBottom: 60,
          }}
          className="footer-grid"
        >
          {/* Brand */}
          <div>
            <Link
              href="/"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.35rem',
                textDecoration: 'none',
                color: 'var(--paper)',
                display: 'inline-flex',
                alignItems: 'baseline',
                gap: '0.4em',
                letterSpacing: '-0.01em',
                marginBottom: 14,
              }}
            >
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
              />
              Niamh&rsquo;s Pet Care
            </Link>
            <p style={{ fontSize: '0.95rem', color: 'rgba(251,245,232,0.7)', maxWidth: '28ch', lineHeight: 1.6, margin: 0 }}>
              Independent pet care in and around Alton, Hampshire. Walks, sits, visits — any species, one familiar face.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--terracotta-soft)', fontWeight: 500, margin: '0 0 20px' }}>
              Services
            </h4>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.95rem' }}>
              {[
                { href: '/services#walking', label: 'Dog walking' },
                { href: '/services#sitting', label: 'Pet sitting' },
                { href: '/services#visits', label: 'Pet visits' },
                { href: '/services#addons', label: 'Add-ons' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} style={{ color: 'var(--paper)', textDecoration: 'none', transition: 'color 0.15s ease' }}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--terracotta-soft)', fontWeight: 500, margin: '0 0 20px' }}>
              Get in touch
            </h4>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.95rem' }}>
              <li><Link href="/contact" style={{ color: 'var(--paper)', textDecoration: 'none' }}>Contact form</Link></li>
              <li><Link href="mailto:hello@niamhspetcare.co.uk" style={{ color: 'var(--paper)', textDecoration: 'none' }}>hello@niamhspetcare.co.uk</Link></li>
              <li style={{ color: 'rgba(251,245,232,0.7)' }}>Alton, Hampshire</li>
              <li style={{ color: 'rgba(251,245,232,0.7)' }}>10 mile radius</li>
            </ul>
          </div>

          {/* Small print */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--terracotta-soft)', fontWeight: 500, margin: '0 0 20px' }}>
              The small print
            </h4>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.95rem', color: 'rgba(251,245,232,0.7)' }}>
              {['Fully insured', 'References on request', 'Free meet & greet', 'No agency, just me'].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div
          style={{
            borderTop: '1px solid rgba(251,245,232,0.15)',
            paddingTop: 28,
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
            fontSize: '0.85rem',
            color: 'rgba(251,245,232,0.55)',
            fontFamily: 'var(--font-mono)',
            letterSpacing: '0.04em',
          }}
        >
          <span>&copy; 2026 Niamh&rsquo;s Pet Care</span>
          <span>Made with care in Hampshire</span>
        </div>
      </div>
    </footer>
  )
}
