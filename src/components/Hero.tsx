import { BrandMark } from './BrandMark'

export function Hero() {
  return (
    <section id="home" className="hero surface-dark" aria-labelledby="hero-title">
      <div className="hero__ghost" aria-hidden="true">
        SOLACE
      </div>
      <div className="hero__arch" aria-hidden="true" />

      <div className="container-shell hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">
            <BrandMark className="eyebrow__mark" />
            Specialty coffee · a concept for Ahmedabad
          </p>
          <h1 id="hero-title" className="hero__title">
            <span>A PAUSE </span>
            <span>WORTH </span>
            <span className="hero__title-accent">KEEPING.</span>
          </h1>
          <p className="hero__lede">
            Careful coffee, warm ceramics and a room that asks nothing of you.
            This is SOLACE — a fictional café built around the rituals that
            make an ordinary day feel considered.
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#menu">
              Explore the menu
              <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                <path d="M4 10h11M11 5l5 5-5 5" />
              </svg>
            </a>
            <a className="text-link" href="#visit">
              Find the café
              <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                <path d="M5 15 15 5M7 5h8v8" />
              </svg>
            </a>
          </div>
        </div>

        <figure className="hero__figure">
          <div className="hero__frame">
            <img
              className="hero__image"
              src="/images/hero-latte-900.webp"
              srcSet="/images/hero-latte-900.webp 900w, /images/hero-latte-1400.webp 1400w"
              sizes="(min-width: 1100px) 46vw, (min-width: 700px) 70vw, 100vw"
              width={900}
              height={1200}
              alt="Cups of coffee with leaf-shaped latte art on a café table"
              fetchPriority="high"
              decoding="async"
            />
            <div className="hero__seal" aria-hidden="true">
              <span>S</span>
              <span>01</span>
            </div>
          </div>
          <figcaption className="hero__caption">
            <span>01 / The daily ritual</span>
            <span>Concept imagery</span>
          </figcaption>
        </figure>
      </div>

      <div className="container-shell hero__foot">
        <a className="hero__scroll" href="#menu">
          <span className="hero__scroll-line" aria-hidden="true" />
          Scroll to explore
        </a>
        <p>Fictional concept · prices and details are illustrative</p>
      </div>
    </section>
  )
}
