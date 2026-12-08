
import image1 from '../../assets/WhatWeDo/Image-1.1.png'
import image2 from '../../assets/WhatWeDo/Image-2.1.png'
import image3 from '../../assets/WhatWeDo/Image-3.1.png'

function WhatWeDo() {
  return (
    <section className="what-we-do">

      <div className="what-we-do-heading">
        <h2>WHAT WE DO</h2>
        <p>We bring a touch of that simple magic into your world.</p>
      </div>

      <div className="services-list">

        <div className="service-card">
          <h3>1</h3>
          <img src={image1} alt="Flowers" />
          <h2>FLORAL INSTALLATIONS</h2>
          <p>Living art for homes, businesses, and events.</p>
        </div>

        <div className="service-card">
          <h3>2</h3>
          <img src={image2} alt="Plants" />
          <h2>NATIVE PLANT ARRANGEMENTS</h2>
          <p>
            Whether it's a private retreat or a public space,
            we craft floral experiences that bloom beyond expectations.
          </p>
        </div>

        <div className="service-card">
          <h3>3</h3>
          <img src={image3} alt="Floral arrangement" />
          <h2>CUSTOM FLORAL CONCEPTS</h2>
          <p>
            Your vision, our blooms. We build arrangements that
            are both personal and exquisitely simple.
          </p>
        </div>

      </div>

    </section>
  )
}

export default WhatWeDo
