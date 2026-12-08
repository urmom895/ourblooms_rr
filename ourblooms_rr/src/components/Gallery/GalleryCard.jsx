
function GalleryCard(props) {
  return (
    <div className="gallery-card">
      <div className="gallery-card-title">
        <h2>{props.title}</h2>
        <p>{props.price}</p>
      </div>

      <picture>
        {props.mobileImage && (
          <source
            media="(max-width: 799px)"
            srcSet={props.mobileImage}
          />
        )}

        {props.tabletImage && (
          <source
            media="(min-width: 800px) and (max-width: 1279px)"
            srcSet={props.tabletImage}
          />
        )}

        <img src={props.image} alt={props.title} />
      </picture>
    </div>
  )
}

export default GalleryCard
