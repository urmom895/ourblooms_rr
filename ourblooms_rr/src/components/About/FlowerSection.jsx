
import flower1 from '../../assets/Flowers/Image.png'
import flower2 from '../../assets/Flowers/Image-1.png'
import flower3 from '../../assets/Flowers/Image-2.png'

function FlowerSection() {
  return (
    <section className="flower-section">
      <div className="about-flowers">
        <img src={flower1} alt="Pink flowers" />
        <img src={flower2} alt="Purple flowers" />
        <img src={flower3} alt="White flower" />
      </div>
    </section>
  )
}

export default FlowerSection
