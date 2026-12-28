import { useState } from 'react'
import './hero.css'
import asterOneImage from './1a7740d22dcf59346eccba4408fd88a54be8cb12 (1).png'
// import asterTwoImage from './1a7740d22dcf59346eccba4408fd88a54be8cb12.png'
import coworksOneImage from './Object (3).png'
import todayImage from './c34d8151370d7761956289352c5ba0de27c3c082.png'
// import logoTwoImage from './Logo 2.png'
import coworksTwoImage from './Object (2).png'
import makeLessImage from './Object (1).png'
import renameOneImage from './rename1.png'

const newsCards = [
  {
    category: 'Lifestyle',
    title: '10 ways to reduce your office work depression.',
    image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=500&q=85',
  },
  {
    category: 'Lifestyle',
    title: 'How to win any job you want. Get started with 5 steps.',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=500&q=85',
  },
  {
    category: 'Lifestyle',
    title: '10 ways to reduce your office work depression.',
    image: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=500&q=85',
  },
  {
    category: 'Lifestyle',
    title: 'How to win any job you want. Get started with 5 steps.',
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=500&q=85',
  },
]

const brandNames = [
  { image: asterOneImage, alt: 'Aster' },
  { image: renameOneImage, alt: 'Rename' },
  // { image: asterTwoImage, alt: 'Aster' },
  { image: coworksOneImage, alt: 'Coworks' },
  { image: todayImage, alt: 'Today' },
  // { image: logoTwoImage, alt: 'Partner' },
  // { image: coworksTwoImage, alt: 'Coworks' },
  { image: makeLessImage, alt: 'MakeLess' },
]

function Hero() {
  const [cardOffset, setCardOffset] = useState(0)

  const visibleCards = newsCards.map(
    (_, index) => newsCards[(index + cardOffset) % newsCards.length],
  )

  return (
    <main className="hero-page">
      <section className="global-brands" aria-labelledby="brands-heading">
        <img
          className="brands-image"
          src="https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=900&q=85"
          alt="Industrial oil and gas facility"
        />
        <div className="brands-copy">
          <h1 id="brands-heading">Our global brands</h1>
          <p>
           ExxonMobil manages an industry-leading portfolio of resources, and is one of the largest integrated fuels, lubricants and chemical companies in the world. We’ve evolved our operating model and global organization to better leverage the scale of our increasingly integrated company and global brands.
          </p>
          <a href="#newsroom" className='btn2'>
            See all works <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <div className="brand-strip" aria-label="Partner brands">
        {brandNames.map((brand, index) => (
          <img
            className="brand-image"
            src={brand.image}
            alt={brand.alt}
            key={`${brand.alt}-${index}`}
          />
        ))}
      </div>

      <section className="newsroom" id="newsroom" aria-labelledby="newsroom-heading">
        <div className="newsroom-heading">
          <h2 id="newsroom-heading">Our Newsroom</h2>
          <p>
            ExxonMobil announces an industry-leading portfolio of resources
            and is proud to support the world&apos;s integrated fuels.
          </p>
        </div>

        <div className="newsroom-carousel">
          <div className="news-cards">
            {visibleCards.map((card, index) => (
              <article className="news-card" key={`${card.title}-${index}`}>
                <img src={card.image} alt="" />
                <div className="news-card-body">
                  <p className="category">{card.category}</p>
                  <h3>{card.title}</h3>
                </div>
              </article>
            ))}
          </div>

          <div className="carousel-controls" aria-label="News carousel controls">
            <button
              type="button"
              aria-label="Previous news"
              onClick={() =>
                setCardOffset((current) => (current - 1 + newsCards.length) % newsCards.length)
              }
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next news"
              onClick={() =>
                setCardOffset((current) => (current + 1) % newsCards.length)
              }
            >
              →
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Hero