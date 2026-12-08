
import logo from '../../assets/Logo/Image.png'
import hero from '../../assets/Hero/Image.png'

function Header() {
  return (
    <section className="home-hero">

      <img
        className="home-logo"
        src={logo}
        alt="Our Blooms"
      />

      <img
        className="home-hero-image"
        src={hero}
        alt="Our Blooms flower"
      />

    </section>
  )
}

export default Header
