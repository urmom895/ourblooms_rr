
import image1 from '../../assets/Carousel/Image-1.png'
import image2 from '../../assets/Carousel/Image-2.png'
import image3 from '../../assets/Carousel/Image-3.png'
import image4 from '../../assets/Carousel/Image-4.png'
import image5 from '../../assets/Carousel/Image-5.png'

function Carousel() {
  return (
    <div className="flower-carousel">
      <div className="flower-carousel-track">
        <img src={image1} alt="Flowers" />
        <img src={image2} alt="Flowers" />
        <img src={image3} alt="Flowers" />
        <img src={image4} alt="Flowers" />
        <img src={image5} alt="Flowers" />
      </div>
    </div>
  )
}

export default Carousel
