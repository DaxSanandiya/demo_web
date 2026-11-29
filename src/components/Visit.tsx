import { visitDetails } from '../data/content'
import { BrandMark } from './BrandMark'

function MapPlaceholder() {
  return (
    <svg
      className="visit__map"
      viewBox="0 0 320 320"
      fill="none"
      role="img"
      aria-label="Decorative abstract map placeholder, not a location map"
    >
      <circle cx="160" cy="160" r="148" stroke="currentColor" strokeOpacity="0.28" />
      <circle cx="160" cy="160" r="104" stroke="currentColor" strokeOpacity="0.4" />
      <circle cx="160" cy="160" r="58" stroke="currentColor" strokeOpacity="0.6" />
      <path d="M12 160h296M160 12v296" stroke="currentColor" strokeOpacity="0.18" />
      <circle cx="160" cy="160" r="9" fill="currentColor" />
      <text x="160" y="292" textAnchor="middle" className="visit__map-text">
        DECORATIVE MAP
      </text>
    </svg>
  )
}

export function Visit() {
  return (
    <section id="visit" className="visit surface-dark section-pad" aria-labelledby="visit-title">
      <div className="container-shell">
        <div className="visit__heading">
          <div>
            <p className="eyebrow">
              <BrandMark className="eyebrow__mark" />
              05 / Come by
            </p>
            <h2 id="visit-title" className="section-title">
              FIND YOUR{' '}
              <br />
              CORNER.
            </h2>
          </div>
          <span className="demo-badge demo-badge--dark">
            Placeholder details — not a real business
          </span>
        </div>

        <div className="visit__grid">
          <div className="visit__details">
            <div className="visit__row">
              <span className="visit__label">Address</span>
              <div className="visit__value">
                {visitDetails.addressLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </div>
            </div>

            <div className="visit__row">
              <span className="visit__label">Opening hours</span>
              <div className="visit__value">
                {visitDetails.hours.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </div>
            </div>

            <div className="visit__row">
              <span className="visit__label">Phone</span>
              <div className="visit__value">
                <span>{visitDetails.phone}</span>
                <small>{visitDetails.phoneNote}</small>
              </div>
            </div>

            <div className="visit__row">
              <span className="visit__label">WhatsApp</span>
              <div className="visit__value">
                <span>Not connected</span>
                <small>Demo placeholder — no number connected</small>
              </div>
            </div>

            <div className="visit__row visit__row--links">
              <span className="visit__label">Elsewhere</span>
              <div className="visit__links">
                <a
                  href={visitDetails.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open a map search (demo)
                  <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                    <path d="M5 15 15 5M7 5h8v8" />
                  </svg>
                </a>
                <a
                  href={visitDetails.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram placeholder link — opens Instagram home in a new tab"
                >
                  Instagram (placeholder)
                  <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                    <path d="M5 15 15 5M7 5h8v8" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="visit__map-wrap">
            <MapPlaceholder />
            <p>
              Decorative graphic — not a location map. No fabricated destination;
              the demo link opens a general Ahmedabad café search instead.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
