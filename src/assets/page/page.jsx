import { useState } from 'react'
import './page.css'

const services = [
  {
    title: 'Exploration and Production',
    summary: 'Finding and producing energy responsibly',
    description:
      "The need for energy is universal. That's why ExxonMobil scientists and engineers are pioneering new research and pursuing new technologies to reduce emissions while creating more efficient fuels.",
    image:
      'https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=1200&q=85',
    alt: 'Oil and gas exploration facility',
    icon: 'compass',
  },
  {
    title: 'Refining and Processing',
    summary: 'Turning raw resources into useful products',
    description:
      'Our refining operations transform crude oil and other feedstocks into the products that help people live, work and move.',
    image:
      'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=1200&q=85',
    alt: 'Industrial refinery processing plant',
    icon: 'refinery',
  },
  {
    title: 'Transportation and Distribution',
    summary: 'Moving energy safely and efficiently',
    description:
      'A reliable transportation network connects production with customers while maintaining high standards for safety and efficiency.',
    image:
      'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=85',
    alt: 'Transportation and distribution network',
    icon: 'truck',
  },
  {
    title: 'Marketing and Sales',
    summary: 'Delivering products that customers need',
    description:
      'We provide trusted products and services through a global network designed to meet the needs of businesses and communities.',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85',
    alt: 'Marketing and sales analytics',
    icon: 'chart',
  },
  {
    title: 'Research and Development',
    summary: 'Creating lower-emission energy solutions',
    description:
      'Research teams develop practical technologies that improve efficiency, reduce emissions and support a lower-carbon future.',
    image:
      'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=85',
    alt: 'Research and development laboratory',
    icon: 'research',
  },
]

function ServiceIcon({ type }) {
  if (type === 'refinery') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 20h18M5 20V9l4-3v14M13 20V5l5 3v12M7 10h4M15 10h3M8 14h2M16 14h2" />
      </svg>
    )
  }

  if (type === 'truck') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z" />
        <circle cx="7" cy="18" r="2" />
        <circle cx="18" cy="18" r="2" />
      </svg>
    )
  }

  if (type === 'chart') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
      </svg>
    )
  }

  if (type === 'research') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 15h8" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 4v5M20 12h-5M12 20v-5M4 12h5" />
    </svg>
  )
}

function Page() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeService = services[activeIndex]

  return (
    <main className="page-shell">
      <section className="what-we-do-section" aria-labelledby="what-we-do-title">
        <div className="what-we-do-container">
          <div className="what-we-do-header">
            <div>
              <p className="what-we-do-kicker">What we do</p>
              <h1 id="what-we-do-title">Energy that fuels the world</h1>
            </div>

            <p className="what-we-do-intro">
              The need for energy is universal. That&apos;s why ExxonMobil scientists
              and engineers are pioneering new research and pursuing new technologies
              to reduce emissions while creating more efficient fuels.
            </p>
          </div>

          <div className="what-we-do-layout">
            <div className="service-menu" aria-label="Oil and gas services">
              {services.map((service, index) => (
                <button
                  className={`service-menu-item ${activeIndex === index ? 'is-active' : ''}`}
                  type="button"
                  key={service.title}
                  onClick={() => setActiveIndex(index)}
                  aria-pressed={activeIndex === index}
                >
                  <span className="service-menu-icon">
                    <ServiceIcon type={service.icon} />
                  </span>
                  <span>
                    <strong>{service.title}</strong>
                    <small>{service.summary}</small>
                  </span>
                </button>
              ))}
            </div>

            <article className="service-feature" aria-live="polite">
              <h2>{activeService.title}</h2>
              <img src={activeService.image} alt={activeService.alt} />
              <p>{activeService.description}</p>
              <a href="#start-free-trial">
                Start a free trial
                <span aria-hidden="true">→</span>
              </a>
            </article>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Page
