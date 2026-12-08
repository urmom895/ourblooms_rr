
import tulipImage from '../../assets/Tulips/Image.png'

function AboutEnding() {
  return (
    <section className="about-ending">

      <img
        className="about-tulip-image"
        src={tulipImage}
        alt="Pink tulips"
      />

      <div className="about-ending-content">
        <p>
          From humble beginnings, Bloom&Co has grown into a beloved
          local destination, known for its artistic arrangements,
          personal service, and commitment to quality.
        </p>

        <p>
          Discover how we can add a touch of natural beauty to
          your next event.
        </p>

        <button className="yellow-button">
          BOOK A CONSULTATION
        </button>
      </div>

    </section>
  )
}

export default AboutEnding
