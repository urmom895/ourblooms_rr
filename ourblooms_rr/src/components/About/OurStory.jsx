
import lilyImage from '../../assets/Lily/Image.png'
import FlowerSection from './FlowerSection'

function OurStory() {
  return (
    <section className="about-story">

      <div className="about-story-top">
        <p className="about-label">OUR STORY</p>

        <img
          className="about-owner-image"
          src={lilyImage}
          alt="Lily Smith holding flowers"
        />

        <div className="about-owner">
          <h3>LILY SMITH</h3>
          <p>Owner</p>
        </div>
      </div>

      <h2 className="about-intro">
        Our Blooms was founded in honor of Lily Smith's loving aunts,
        Teresa and Beth.
      </h2>

      <FlowerSection />

      <div className="about-story-text">
        <p>
          Lily's journey with flowers began in the heart of Oregon,
          amidst the flourishing fields of her aunts' flower farm.
          It was there, surrounded by the abundance of nature, that
          she discovered her passion for floral design. From learning
          the names of each bloom to understanding the delicate balance
          of a bouquet, she absorbed the artistry of flowers.
        </p>

        <p>
          Our Blooms is the expression of that lifelong passion, a
          place where her love for flowers translates into beautifully
          curated arrangements that bring joy and elegance to your spaces.
        </p>
      </div>

    </section>
  )
}

export default OurStory
