import { useEffect, useRef, useState } from 'react'
import { navLinks } from '../data/content'
import { Wordmark } from './Wordmark'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const frame = window.requestAnimationFrame(() => firstLinkRef.current?.focus())

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      window.cancelAnimationFrame(frame)
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <div className="container-shell site-header__inner">
        <a className="site-header__brand" href="#top" aria-label="SOLACE — back to top">
          <Wordmark />
        </a>

        <nav className="site-nav" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a key={link.href} className="site-nav__link" href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <a className="site-header__cta" href="#visit">
          Visit us
          <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
            <path d="M4 10h11M11 5l5 5-5 5" />
          </svg>
        </a>

        <button
          ref={toggleRef}
          type="button"
          className={`nav-toggle ${menuOpen ? 'nav-toggle--open' : ''}`}
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={`mobile-nav ${menuOpen ? 'mobile-nav--open' : ''}`}
        hidden={!menuOpen}
      >
        <nav className="container-shell mobile-nav__inner" aria-label="Mobile navigation">
          <p className="eyebrow">Explore SOLACE</p>
          {navLinks.map((link, index) => (
            <a
              key={link.href}
              ref={index === 0 ? firstLinkRef : undefined}
              className="mobile-nav__link"
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              <span className="mobile-nav__number">0{index + 1}</span>
              {link.label}
            </a>
          ))}
          <a
            className="btn btn--primary mobile-nav__cta"
            href="#visit"
            onClick={() => setMenuOpen(false)}
          >
            Plan a visit
          </a>
          <p className="mobile-nav__note">Fictional concept · demo website</p>
        </nav>
      </div>
    </header>
  )
}
