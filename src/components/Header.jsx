import { useEffect, useState } from 'react'
import './Header.css'

const links = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container site-header__inner">
        <a href="#top" className="site-header__mark">
          <span className="site-header__dot" aria-hidden="true" />
          devashish<span className="site-header__mark-muted">.bhadoria</span>
        </a>
        <nav className="site-header__nav" aria-label="Primary">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a href="/resume.pdf" className="site-header__resume">
            Resume ↓
          </a>
        </nav>
      </div>
    </header>
  )
}
