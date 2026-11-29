import { galleryImages } from '../data/content'
import { BrandMark } from './BrandMark'

export function Gallery() {
  return (
    <section id="gallery" className="gallery surface-light section-pad" aria-labelledby="gallery-title">
      <div className="container-shell">
        <div className="section-head section-head--gallery">
          <div>
            <p className="eyebrow">
              <BrandMark className="eyebrow__mark" />
              04 / The gallery
            </p>
            <h2 id="gallery-title" className="section-title">
              THE IN-BETWEEN.
            </h2>
          </div>
          <p className="section-head__gallery-note">
            Five scenes, five different crops. A curated sequence rather than a
            wall of identical squares.
          </p>
        </div>

        <div className="gallery__grid">
          {galleryImages.map((image, index) => (
            <figure key={image.id} className={`gallery__item ${image.className}`}>
              <div className="gallery__frame">
                <img
                  src={image.src}
                  srcSet={image.srcSet}
                  sizes="(min-width: 1000px) 38vw, (min-width: 640px) 48vw, 100vw"
                  width={image.width}
                  height={image.height}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption>
                <span>0{index + 1}</span>
                {image.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
