import React, { useEffect } from 'react'
import { portfolioData } from './data/portfolioData'

function Icon({ name }) {
  const common = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  const paths = {
    spark: <><path d="m12 3-1.5 4.5L6 9l4.5 1.5L12 15l1.5-4.5L18 9l-4.5-1.5L12 3Z"/><path d="m5 15-.8 2.2L2 18l2.2.8L5 21l.8-2.2L8 18l-2.2-.8L5 15Z"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    arrow: <><path d="M5 12h14"/><path d="m14 7 5 5-5 5"/></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></>,
    grid: <><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></>,
    layers: <><path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/></>,
  }
  return <svg {...common}>{paths[name] || paths.spark}</svg>
}

export default function ProductDetailPage({ productSlug, onNavigate }) {
  const product = portfolioData.find((item) => item.slug === productSlug) || portfolioData[0]

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [productSlug])

  return (
    <div className="product-detail-page">
      {/* Hero Section */}
      <section className="prod-hero section-pad">
        <div className="container">
          <div className="prod-hero-card">
            <div className="prod-hero-copy">
              <span className="eyebrow">{product.eyebrow}</span>
              <h1>{product.title}</h1>
              <p className="prod-hero-tagline">{product.tagline}</p>
              <p className="prod-hero-overview">{product.overview}</p>
              
              <div className="prod-hero-stats">
                {product.stats.map((stat, idx) => (
                  <div key={idx} className="prod-stat-item">
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="prod-hero-visual">
              <img src={product.heroImage} alt={product.title} className="prod-hero-img" />
              <div className="prod-visual-badge">
                <Icon name="shield" />
                <div>
                  <strong>MNC Standard Formulation</strong>
                  <small>FSSAI &amp; ISO 22000 Certified Quality</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Product Lines & Specialized Formulations */}
      <section className="section section-white">
        <div className="container">
          <div className="section-head text-center">
            <p className="eyebrow">Product Lineup</p>
            <h2>Specialized Ingredient <span>Formulations</span></h2>
            <p className="section-desc">
              Explore how Madecaan’s {product.title.toLowerCase()} deliver high-performance sensory impact, functional stability, and cost-in-use optimization.
            </p>
          </div>

          <div className="prod-solutions-grid">
            {product.keyProductLines.map((line, idx) => (
              <article key={idx} className="prod-solution-card">
                <div className="prod-card-header">
                  <span className="prod-card-num">0{idx + 1}</span>
                  <h3>{line.title}</h3>
                </div>
                <p className="prod-card-desc">{line.description}</p>
                <div className="prod-benefits-list">
                  <strong>Key Technical &amp; Operational Benefits:</strong>
                  <ul>
                    {line.benefits.map((benefit, bIdx) => (
                      <li key={bIdx}>
                        <span className="check-icon-wrap"><Icon name="check" /></span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Advantages & Quality Standards */}
      <section className="section prod-advantages-section">
        <div className="container">
          <div className="prod-advantages-card">
            <div className="prod-advantages-header">
              <span className="eyebrow">Quality &amp; Compliance Guarantee</span>
              <h2>Madecaan Quality &amp; <span>Standardization</span></h2>
              <p>Industry-leading quality assurance, laboratory analytical testing, and supply chain reliability for {product.title.toLowerCase()}.</p>
            </div>
            
            <div className="prod-advantages-grid">
              {product.qualityAssurance.map((adv, idx) => (
                <div key={idx} className="prod-adv-item">
                  <div className="prod-adv-icon"><Icon name="layers" /></div>
                  <p>{adv}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Cross-Portfolio Quick Navigation Bar */}
      <section className="section prod-cross-nav-section">
        <div className="container">
          <div className="section-head text-center">
            <p className="eyebrow">Full Ingredient Range</p>
            <h2>Explore Our Complete <span>Product Portfolio</span></h2>
          </div>

          <div className="prod-cross-grid">
            {portfolioData.map((item) => (
              <a 
                key={item.slug} 
                href={`/#/product/${item.slug}`}
                className={`prod-cross-chip ${item.slug === product.slug ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault()
                  if (onNavigate) onNavigate(`product/${item.slug}`)
                }}
              >
                <img src={item.heroImage} alt={item.title} className="prod-cross-thumb" />
                <span>{item.title}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section prod-cta-section">
        <div className="container">
          <div className="prod-cta-card">
            <div>
              <p className="eyebrow">Sample Kit &amp; Formulation Consultation</p>
              <h2>Request Samples of <span>{product.title}</span></h2>
              <p>Our food technologists are ready to provide sample kits, bench-matching, technical specifications (COA), or pilot trial assistance.</p>
            </div>
            <a 
              className="button button-large" 
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                if (onNavigate) onNavigate('home', '#contact')
              }}
            >
              Request Sample Kit <Icon name="arrow" />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
