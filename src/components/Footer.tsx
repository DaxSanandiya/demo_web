import { navLinks } from '../data/content'
import { Wordmark } from './Wordmark'

export function Footer() {
  return (
    <footer className="footer surface-dark" aria-labelledby="footer-title">
      <div className="container-shell">
        <div className="footer__top">
          <div>
            <h2 id="footer-title" className="footer__signature">
              <Wordmark />
            </h2>
            <p>A fictional coffee house, designed as a demonstration.</p>
          </div>
          <nav className="footer__nav" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
            <a href="#top">Back to top</a>
          </nav>
        </div>

        <div className="footer__bottom">
          <p>
            SOLACE is a fictional concept. Address, hours, menu prices and
            contact details are illustrative placeholders.
          </p>
          <p>Editorial web design demo · Ahmedabad, India</p>
        </div>
      </div>
    </footer>
  )
}
