import './homepage.css'
import logoImage from './logo.png'

function Homepage() {
  return (
    <div className="website">

      {/* Navigation */}
      <nav className="navbar">
        <a href="#home" className="logo" aria-label="Home">
          <img src={logoImage} alt="Company logo" />
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Product</a>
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

      {/* About section */}
      <section className="about-section" id="products">
        <p className="section-label">ABOUT OUR COMPANY</p>
        <h2>Who We Are</h2>
        <p>
          We are committed to delivering reliable energy solutions
          through innovation, technology and responsible operations.
        </p>
      </section>

    </div>
  );
}
export default Homepage