'use client'

const Footer = () => (
  <footer
    style={{
      position: 'fixed',
      bottom: 24,
      right: 28,
      fontFamily: 'var(--font-ibm-mono), monospace',
      fontSize: 10,
      letterSpacing: '0.25em',
      textTransform: 'uppercase',
      color: 'rgba(245, 242, 237, 0.45)',
      pointerEvents: 'none',
      userSelect: 'none',
    }}
  >
    RUBENIUS GALLERY
  </footer>
)

export default Footer;