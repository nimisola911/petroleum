import './age.css'

function Age() {
  return (
    <main className="age-page">
      <section className="connect-banner" aria-labelledby="connect-title">
        <div className="connect-copy">
          <h1 id="connect-title">Let&apos;s Connect with us</h1>
          <p>
            With lots of unique blocks, you can easily build a page without
            coding. Build your next landing page.
          </p>
        </div>
        <a className="connect-button" href="#contact">
          Contact Us
        </a>
      </section>

      <footer className="oil-footer" id="contact">
        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="#home">Home</a>
          <a href="#blog">Blog</a>
          <a href="#about">About us</a>
          <a href="#contact">Contact us</a>
          <a href="#privacy">Privacy Policy</a>
        </nav>

        <section className="newsletter" aria-labelledby="newsletter-title">
          <h2 id="newsletter-title">
            Subscribe to our news letter to get
            <br />
            latest updates and news
          </h2>

          <form
            className="newsletter-form"
            onSubmit={(event) => event.preventDefault()}
          >
            <label className="sr-only" htmlFor="newsletter-email">
              Enter your email
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="Enter Your Email"
              required
            />
            <button type="submit">Subscribe</button>
          </form>
        </section>

        <div className="footer-bottom">
          <div className="footer-contact">
            <p>Oil &amp; Gas Ltd. 269, Fintown</p>
            <p>Hollow, Oil &amp; Gas. 9207938 9290</p>
          </div>

          <div className="social-links" aria-label="Social media">
            <a href="#facebook" aria-label="Facebook">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14 8h3V4h-3c-3.3 0-5 2-5 5v3H6v4h3v5h4v-5h3l1-4h-4V9c0-.7.3-1 1-1Z" />
              </svg>
            </a>
            <a href="#twitter" aria-label="Twitter">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 6.2c-.6.3-1.3.5-2 .6a3.5 3.5 0 0 0-6 2.4v.8A9.9 9.9 0 0 1 4.8 5.8a3.5 3.5 0 0 0 1.1 4.7c-.5 0-1-.1-1.5-.4 0 1.7 1.2 3.1 2.8 3.4-.5.1-1 .2-1.5.1.4 1.4 1.7 2.4 3.2 2.4A7 7 0 0 1 4 17.4 9.9 9.9 0 0 0 19.4 8.7V8c.7-.5 1.2-1.1 1.6-1.8Z" />
              </svg>
            </a>
            <a href="#instagram" aria-label="Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="4" y="4" width="16" height="16" rx="4" />
                <circle cx="12" cy="12" r="3.5" />
                <circle cx="17" cy="7" r=".8" />
              </svg>
            </a>
            <a href="#linkedin" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 9v10M6 5.5v.1M10 19V9m0 5c0-3 6-3.5 6 0v5M10 13c0-3 6-3.5 6 0" />
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </main>
  )
}

export default Age