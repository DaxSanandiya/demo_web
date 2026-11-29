import { featuredItems } from '../data/content'
import { BrandMark } from './BrandMark'

export function FeaturedMenu() {
  return (
    <section id="menu" className="menu-section surface-light section-pad" aria-labelledby="menu-title">
      <div className="container-shell">
        <div className="section-head">
          <div>
            <p className="eyebrow">
              <BrandMark className="eyebrow__mark" />
              02 / The menu
            </p>
            <h2 id="menu-title" className="section-title">
              THE GOOD{' '}
              <br />
              STUFF.
            </h2>
          </div>
          <div className="section-head__aside">
            <p>
              A small, legible menu of drinks and baked things. The photography
              sets the mood; the words do the explaining.
            </p>
            <a className="text-link text-link--dark" href="#full-menu">
              See the complete menu
              <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                <path d="M4 10h11M11 5l5 5-5 5" />
              </svg>
            </a>
            <span className="demo-badge">Demo menu · illustrative prices</span>
          </div>
        </div>

        <div className="menu-grid">
          {featuredItems.map((item, index) => (
            <article key={item.id} className={`menu-item menu-item--${index + 1}`}>
              {item.image && (
                <div className="menu-item__media">
                  <img
                    src={item.image.src}
                    srcSet={item.image.srcSet}
                    sizes={index === 0 ? '(min-width: 900px) 42vw, 100vw' : '(min-width: 900px) 34vw, 100vw'}
                    width={item.image.width}
                    height={item.image.height}
                    alt={item.image.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              )}
              <div className="menu-item__body">
                <div className="menu-item__meta">
                  <span>{item.index}</span>
                  <span>{item.tag}</span>
                </div>
                <h3 className="menu-item__name">{item.name}</h3>
                <p className="menu-item__description">{item.description}</p>
                <p className="menu-item__price">{item.price}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
