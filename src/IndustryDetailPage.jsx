import React, { useEffect } from 'react'
import { industriesData } from './data/industryData'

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

export default function IndustryDetailPage({ industrySlug, onNavigate }) {
  const industry = industriesData.find((item) => item.slug === industrySlug) || industriesData[0]

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [industrySlug])

  return (
    <div className="industry-detail-page">
      {/* Hero Section */}
      <section className="ind-hero section-pad">
        <div className="container">
          <div className="ind-hero-card">
            <div className="ind-hero-copy">
              <span className="eyebrow">{industry.eyebrow}</span>
              <h1>{industry.title}</h1>
              <p className="ind-hero-tagline">{industry.tagline}</p>
              <p className="ind-hero-overview">{industry.overview}</p>
              
              <div className="ind-hero-stats">
                {industry.stats.map((stat, idx) => (
                  <div key={idx} className="ind-stat-item">
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="ind-hero-visual">
              <img src={industry.heroImage} alt={industry.title} className="ind-hero-img" />
              <div className="ind-visual-badge">
                <Icon name="shield" />
                <div>
                  <strong>MNC Standard Formulation</strong>
                  <small>FSSAI &amp; ISO 22000 Quality</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Applications & Formulation Solutions */}
      <section className="section section-white">
        <div className="container">
          <div className="section-head text-center">
            <p className="eyebrow">Sector Expertise</p>
            <h2>Tailored Formulation <span>Solutions</span></h2>
            <p className="section-desc">
              Discover how Madecaan’s precision ingredient systems solve complex processing challenges for the {industry.title}.
            </p>
          </div>

          <div className="ind-solutions-grid">
            {industry.keyApplications.map((app, idx) => (
              <article key={idx} className="ind-solution-card">
                <div className="ind-card-header">
                  <span className="ind-card-num">0{idx + 1}</span>
                  <h3>{app.title}</h3>
                </div>
                <p className="ind-card-desc">{app.description}</p>
                <div className="ind-benefits-list">
                  <strong>Key Performance Benefits:</strong>
                  <ul>
                    {app.benefits.map((benefit, bIdx) => (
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

      {/* Technical Advantages & Compliance */}
      <section className="section ind-advantages-section">
        <div className="container">
          <div className="ind-advantages-card">
            <div className="ind-advantages-header">
              <span className="eyebrow">Quality &amp; Supply Chain Guarantee</span>
              <h2>Madecaan Technical <span>Advantage</span></h2>
              <p>Why leading global and regional manufacturers partner with us for {industry.title.toLowerCase()} ingredients.</p>
            </div>
            
            <div className="ind-advantages-grid">
              {industry.technicalAdvantages.map((adv, idx) => (
                <div key={idx} className="ind-adv-item">
                  <div className="ind-adv-icon"><Icon name="layers" /></div>
                  <p>{adv}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Cross-Industry Quick Navigation Bar */}
      <section className="section ind-cross-nav-section">
        <div className="container">
          <div className="section-head text-center">
            <p className="eyebrow">Comprehensive Portfolio</p>
            <h2>Explore Other <span>Industries We Serve</span></h2>
          </div>

          <div className="ind-cross-grid">
            {industriesData.map((item) => (
              <a 
                key={item.slug} 
                href={`/#/industry/${item.slug}`}
                className={`ind-cross-chip ${item.slug === industry.slug ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault()
                  if (onNavigate) onNavigate(`industry/${item.slug}`)
                }}
              >
                <img src={item.heroImage} alt={item.title} className="ind-cross-thumb" />
                <span>{item.title}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section ind-cta-section">
        <div className="container">
          <div className="ind-cta-card">
            <div>
              <p className="eyebrow">Custom Formulation Inquiry</p>
              <h2>Need a Custom Solution for <span>{industry.title}?</span></h2>
              <p>Our food technologists and R&amp;D team are ready to co-create, bench-match, or conduct pilot trial runs for your specific recipe requirements.</p>
            </div>
            <a 
              className="button button-large" 
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                if (onNavigate) onNavigate('home', '#contact')
              }}
            >
              Request Technical Trial <Icon name="arrow" />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
