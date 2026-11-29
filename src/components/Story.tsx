import { BrandMark } from './BrandMark'

export function Story() {
  return (
    <section id="story" className="story surface-dark section-pad" aria-labelledby="story-title">
      <div className="story__outline" aria-hidden="true">
        SLOW
      </div>
      <div className="container-shell story__inner">
        <div className="story__copy">
          <p className="eyebrow">
            <BrandMark className="eyebrow__mark" />
            03 / The idea
          </p>
          <h2 id="story-title" className="section-title">
            NOTHING RUSHED.{' '}
            <br />
            NOTHING MISSING.
          </h2>
          <p className="story__quote">
            We built this place around the hour that doesn’t need a reason.
          </p>
          <p className="story__body">
            SOLACE is a design exercise in atmosphere: a small room, a careful
            cup and enough space to stay longer than you planned. The story is
            fictional, but the feeling is the point — a café as a brief pause,
            not a production line.
          </p>
          <div className="ritual-strip" aria-label="The three-step ritual">
            <span>01 · Grind</span>
            <span>02 · Pour</span>
            <span>03 · Pause</span>
          </div>
        </div>

        <figure className="story__figure">
          <div className="story__frame">
            <img
              src="/images/story-barista-900.webp"
              srcSet="/images/story-barista-900.webp 900w, /images/story-barista-1400.webp 1400w"
              sizes="(min-width: 900px) 42vw, 100vw"
              width={900}
              height={675}
              alt="Barista preparing coffee at a café counter"
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption>
            <span>Morning prep</span>
            <span>Concept imagery</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
