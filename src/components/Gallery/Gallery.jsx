import './Gallery.css'

const photos = [
  {
    src: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=600&auto=format&fit=crop',
    caption: 'Fresh off the tawa',
    rotate: '-3deg',
  },
  {
    src: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=600&auto=format&fit=crop',
    caption: 'Sunday special thali',
    rotate: '2deg',
  },
  {
    src: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=600&auto=format&fit=crop',
    caption: 'The evening rush',
    rotate: '-1.5deg',
  },
  {
    src: 'https://images.unsplash.com/photo-1567337710282-00832b415979?q=80&w=600&auto=format&fit=crop',
    caption: 'Non-veg counter',
    rotate: '3deg',
  },
]

function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <div className="gallery__inner">
        <p className="gallery__eyebrow">From the Counter</p>
        <h2 className="gallery__title">A Peek Inside</h2>

        <div className="gallery__grid">
          {photos.map((p) => (
            <figure
              className="polaroid"
              key={p.caption}
              style={{ '--rot': p.rotate }}
            >
              <img src={p.src} alt={p.caption} loading="lazy" />
              <figcaption>{p.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
