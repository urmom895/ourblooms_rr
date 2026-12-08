
import GalleryHeader from './GalleryHeader'
import GalleryGrid from './GalleryGrid'

import service1 from '../../assets/Services/Image-1.1.png'
import service1Tablet from '../../assets/Services/Image-1.2.png'
import service1Phone from '../../assets/Services/Image-1.3.png'

import service2 from '../../assets/Services/Image-2.1.png'
import service2Tablet from '../../assets/Services/Image-2.2.png'
import service2Phone from '../../assets/Services/Image-2.3.png'

import service3 from '../../assets/Services/Image-3.1.png'
import service3Tablet from '../../assets/Services/Image-3.2.png'
import service3Phone from '../../assets/Services/Image-3.3.png'

function Gallery() {
  return (
    <main className="gallery-page">
      <GalleryHeader />
      <GalleryGrid />

      <section className="gallery-services">

        <div className="gallery-service">
          <div>
            <p className="eyebrow">SERVICES</p>
            <h2>FLORAL INSTALLATIONS</h2>
            <p>
              We create clean, contemporary designs that elevate any
              environment, from intimate gatherings to grand events.
            </p>
          </div>

          <picture>
            <source media="(max-width: 799px)" srcSet={service1Phone} />
            <source media="(max-width: 1279px)" srcSet={service1Tablet} />
            <img src={service1} alt="Floral installations" />
          </picture>
        </div>

        <div className="gallery-service">
          <div>
            <h2>NATIVE PLANT ARRANGEMENTS</h2>
            <p>
              Our selection of locally sourced flora brings natural
              resilience and effortless elegance to your home.
            </p>
          </div>

          <picture>
            <source media="(max-width: 799px)" srcSet={service2Phone} />
            <source media="(max-width: 1279px)" srcSet={service2Tablet} />
            <img src={service2} alt="Native plant arrangements" />
          </picture>
        </div>

        <div className="gallery-service">
          <div>
            <h2>CUSTOM FLORAL CONCEPTS</h2>
            <p>
              Your vision, our blooms. We build arrangements that are
              both personal and exquisitely simple.
            </p>
          </div>

          <picture>
            <source media="(max-width: 799px)" srcSet={service3Phone} />
            <source media="(max-width: 1279px)" srcSet={service3Tablet} />
            <img src={service3} alt="Custom floral concepts" />
          </picture>
        </div>

      </section>

      <section className="gallery-work">
        <p className="eyebrow">WORK WITH US</p>
        <h2>
          Discover how we can add a touch of natural beauty to your next event.
        </h2>
        <button className="yellow-button">ABOUT US</button>
      </section>
    </main>
  )
}

export default Gallery
