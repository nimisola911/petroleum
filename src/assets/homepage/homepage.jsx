import './homepage.css'
import logoImage from './logo.png'
import { Link } from 'react-router-dom'
import Page from '../page/page'
import Oil from '../footer/oil'
import Hero from '../../hero/hero'
import Age from '../age/age'
const images = [
  {
    src: 'https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=900&q=85',
    alt: 'Industrial oil and gas facility',
  },
  {
    src: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=85',
    alt: 'Engineers collaborating on an industrial project',
  },
  {
    src: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=85',
    alt: 'Engineer working in an industrial facility',
  },
  {
    src: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=900&q=85',
    alt: 'Industrial engineering and technology',
  },
]

const services = [
  {
    number: '01',
    title: 'Exploration & Production',
    description:
      'Discovering and responsibly developing the resources that keep the world moving.',
  },
  {
    number: '02',
    title: 'Oil & Gas',
    description:
      'Reliable, efficient energy solutions built for the demands of a changing world.',
  },
  {
    number: '03',
    title: 'Energy Technology',
    description:
      'Digital and low-emission technologies that improve performance and reduce impact.',
  },
]
function Homepage() {
  return (
    <div className="website">

      {/* Navigation */}
      <nav className="navbar">
        <a href="#home" className="logo" aria-label="Home">
          <img src={logoImage} alt="Company logo" />
        </a>

       <div className="nav-links">
  <Link to="/">Home</Link>
  <Link to="/page">About Us</Link>
  <a href="#pricing">Pricing</a>
  <a href="#blog">Blog</a>
  <a href="#help">Help</a>
</div>

        <a href="#contact" className="contact-btn">
          Contact Us
        </a>
      </nav>

      {/* Hero section */}
      <section className="hero" id="home">

        <div className="hero-glow"></div>
        <div className="hero-circle circle-one"></div>
        <div className="hero-circle circle-two"></div>

        <div className="hero-content">
          <p className="eyebrow">POWERING TOMORROW</p>

          <h1>
            Pioneering Energy
            <span> Solutions </span>
            for a
            <br />
            Sustainable Future
          </h1>

          <p className="hero-description">
            Advancing the energy sector with cutting-edge technology,
            environmental stewardship, and community engagement.
          </p>

          <div className="hero-actions">
            <a href="#products" className="discover-btn">
              Discover More
            </a>

            <a href="#video" className="video-btn">
              <span className="play-icon">▶</span>
              Watch Video
            </a>
          </div>
        </div>

        {/* Feature cards */}
        <div className="feature-cards">

          <div className="feature-card">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M3 10L12 4L21 10H3Z" />
                <path d="M5 11V18M9 11V18M15 11V18M19 11V18M3 20H21" />
              </svg>
            </div>

            <h3>Economic Growth</h3>

            <p>
              Oil and gas companies play a significant role in driving
              economic growth by creating jobs at various skill levels.
            </p>
          </div>

          <div className="feature-card middle-card">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M3 10L12 4L21 10H3Z" />
                <path d="M5 11V18M9 11V18M15 11V18M19 11V18M3 20H21" />
              </svg>
            </div>

            <h3>Technological Innovation</h3>

            <p>
              Oil and gas companies play a significant role in driving
              innovation and improving energy production.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M3 10L12 4L21 10H3Z" />
                <path d="M5 11V18M9 11V18M15 11V18M19 11V18M3 20H21" />
              </svg>
            </div>

            <h3>Research Advancements</h3>

            <p>
              Research and development help create better energy
              solutions and a more sustainable future.
            </p>
          </div>

        </div>
      </section>
      <main className="page-shell">
      <section className="about-section" aria-labelledby="about-heading">
        <div className="about-container">
          <div className="about-content">
            <p className="section-kicker">Who we are</p>
            <h1 id="about-heading">
              Energy built for
              <span> tomorrow.</span>
            </h1>
            <p className="about-lead">
              The need for energy is universal. That is why our scientists and
              engineers pursue smarter, cleaner technologies while meeting the
              world&apos;s energy needs responsibly.
            </p>
            <p>
              We help industrial and commercial partners reduce emissions through
              carbon capture, hydrogen, biofuels and more efficient operations.
            </p>
            <a className="details-btn" href="#services">
              Explore our work
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="about-gallery" aria-label="Our people and facilities">
            <div className="gallery-column gallery-column--left">
              <img src={images[0].src} alt={images[0].alt} />
              <img src={images[1].src} alt={images[1].alt} />
            </div>
            <div className="gallery-column gallery-column--right">
              <img src={images[2].src} alt={images[2].alt} />
              <img src={images[3].src} alt={images[3].alt} />
            </div>
          </div>
        </div>
      </section>

      <section className="services-section" id="services" aria-labelledby="services-heading">
        <div className="services-heading">
          <div>
            <p className="section-kicker">What we do</p>
            <h2 id="services-heading">Energy that drives the future</h2>
          </div>
          <p>
            From discovery to delivery, we combine deep industry expertise with
            practical innovation to create lasting value.
          </p>
        </div>

        <div className="services-cards">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <span className="service-number">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <span className="service-arrow" aria-hidden="true">→</span>
            </article>
          ))}
        </div>
      </section>
    </main>
    <Page/>
    <Oil/>
    <Hero/>
    <Age/>
    </div>
  );
}
export default Homepage