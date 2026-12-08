
import GalleryCard from './GalleryCard'

import image1 from '../../assets/Gallery/Image-1.png'
import image2 from '../../assets/Gallery/Image-2.png'
import image3 from '../../assets/Gallery/Image-3.png'
import image4 from '../../assets/Gallery/Image-4.png'
import image5 from '../../assets/Gallery/Image-5.png'
import image6 from '../../assets/Gallery/Image-6.png'
import image7 from '../../assets/Gallery/Image-7.png'
import image8 from '../../assets/Gallery/Image-8.png'
import image9 from '../../assets/Gallery/Image-9.png'
import image9Tablet from '../../assets/Gallery/Image-9(2).png'
import image9Phone from '../../assets/Gallery/Image-9(3).png'

function GalleryGrid() {
  return (
    <section className="gallery-products">
      <p className="gallery-category">SEASONAL ARRANGEMENTS</p>

      <div className="gallery-grid">
        <GalleryCard image={image1} title="DAWN BLOOM" price="$55/Bunch" />
        <GalleryCard image={image2} title="SOLSTICE STEMS" price="$30/Bunch" />
        <GalleryCard image={image3} title="WHISPER GREENS" price="$120/Bunch" />
        <GalleryCard image={image4} title="CLARITY PETALS" price="$55/Bunch" />
        <GalleryCard image={image5} title="RIVER STONE" price="$30/Bunch" />
        <GalleryCard image={image6} title="MOONLIT MEADOW" price="$120/Bunch" />
        <GalleryCard image={image7} title="EMBER LEAF" price="$55/Bunch" />
        <GalleryCard image={image8} title="SKYLINE BLOOM" price="$75/Bunch" />

        <GalleryCard
          image={image9}
          tabletImage={image9Tablet}
          mobileImage={image9Phone}
          title="STILL WATERS"
          price="$250/Bunch"
        />
      </div>
    </section>
  )
}

export default GalleryGrid
