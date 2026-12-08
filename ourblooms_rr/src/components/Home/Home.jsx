
import Header from './Header'
import Carousel from './Carousel'
import WhatWeDo from './WhatWeDo'
import workImage from '../../assets/About/Image.png'

export default function Home() {
  return (
    <main className="home-page">

      <Header />

      <section className="who-we-are">
        <p className="eyebrow">WHO WE ARE</p>

        <h2>
          We're Our Blooms® and we're here to help
          you find your floral story.
        </h2>

        <a className="yellow-button" href="/about">
          ABOUT US
        </a>
      </section>

      <Carousel />

      <WhatWeDo />

      <section className="work-with-us">
        <img
          className="work-with-us-image"
          src={workImage}
          alt="Our Blooms floral arrangement"
        />

        <div className="work-with-us-content">
          <p className="eyebrow">WORK WITH US</p>

          <h2>
            Discover how we can add a touch of
            natural beauty to your next event.
          </h2>

          <a className="yellow-button" href="/gallery">
            ABOUT US
          </a>
        </div>
      </section>

    </main>
  )
}
