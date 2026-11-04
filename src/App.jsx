import { useEffect, useState } from 'react'
import CapabilitiesPage from './CapabilitiesPage'
import CareersPage from './CareersPage'
import IndustryDetailPage from './IndustryDetailPage'
import ProductDetailPage from './ProductDetailPage'

import imgFoodProcessing from './assets/industries/food-processing.webp'
import imgFoodService from './assets/industries/food-service.webp'
import imgMeatSeafood from './assets/industries/meat-seafood.webp'
import imgSauces from './assets/industries/sauces.webp'
import imgConvenience from './assets/industries/convenience.webp'
import imgHealth from './assets/industries/health.webp'
import imgPasta from './assets/industries/pasta.webp'
import imgDairy from './assets/industries/dairy.webp'
import imgPrivateLabel from './assets/industries/private-label.webp'
import imgBakery from './assets/industries/bakery.webp'

const industries = [
  {
    slug: 'food-processing',
    title: 'Food Processing Industry',
    subtitle: 'Custom ingredient formulations & systems',
    description: 'Customized ingredient formulations, seasonings, and technical solutions for large-scale food processors.',
    image: imgFoodProcessing,
  },
  {
    slug: 'food-service',
    title: 'Food Service Industry (HoReCa & QSR)',
    subtitle: 'Chef-standard flavor systems & sauces',
    description: 'Chef-standard flavor systems, sauces, and culinary seasonings tailored for hotels, restaurants, caterers, and QSRs.',
    image: imgFoodService,
  },
  {
    slug: 'meat-poultry-seafood',
    title: 'Meat, Poultry & Seafood Processing Industry',
    subtitle: 'High-performance marinades & yield enhancers',
    description: 'High-performance marinades, yield enhancers, preservation systems, and specialized seasoning blends.',
    image: imgMeatSeafood,
  },
  {
    slug: 'sauces-condiments',
    title: 'Sauces, Condiments & Culinary Industry',
    subtitle: 'Flavorful base seasonings & thickeners',
    description: 'Flavorful base seasonings, thickeners, custom emulsifier systems, and premium natural color solutions.',
    image: imgSauces,
  },
  {
    slug: 'convenience-foods',
    title: 'Convenience Foods Industry (RTE & RTC)',
    subtitle: 'Shelf-stable taste infusions & pastes',
    description: 'Shelf-stable taste infusions, seasoning pastes, and functional ingredient systems for RTE & RTC meals.',
    image: imgConvenience,
  },
  {
    slug: 'health-nutrition',
    title: 'Health, Nutrition & Functional Foods',
    subtitle: 'Clean-label & functional ingredients',
    description: 'Functional ingredient solutions, clean-label preservatives, and nutrient-dense taste systems.',
    image: imgHealth,
  },
  {
    slug: 'noodle-pasta-cereal',
    title: 'Noodle, Pasta & Cereal Industry',
    subtitle: 'Specialized tastemakers & blends',
    description: 'Specialized tastemakers, seasoning sachets, dough improvers, and authentic regional flavor profiles.',
    image: imgPasta,
  },
  {
    slug: 'dairy-beverage',
    title: 'Dairy & Beverage Industry',
    subtitle: 'Stabilizers, emulsifiers & flavors',
    description: 'Stabilizer and emulsifier blends, custom flavors, natural color solutions, and texture enhancers.',
    image: imgDairy,
  },
  {
    slug: 'private-label',
    title: 'Private Label & Contract Manufacturing',
    subtitle: 'End-to-end shelf-ready contract mfg',
    description: 'End-to-end shelf-ready formulations, customized packaging, and quality-assured contract production.',
    image: imgPrivateLabel,
  },
  {
    slug: 'bakery-snack',
    title: 'Bakery, Confectionery & Snack Foods',
    subtitle: 'Snack seasonings & coating systems',
    description: 'Innovative snack seasonings, coating systems, shelf-life extenders, and sweet & savory flavor solutions.',
    image: imgBakery,
  },
]

const portfolio = [
  {
    slug: 'seasoning-systems',
    title: 'Seasoning Systems',
    tag: 'Taste',
    description: 'Customized dry and liquid seasoning systems for gravy, curry, rice, snacks, noodles, pasta, baked foods and regional flavours.',
    benefits: ['Consistent flavour', 'Customized profiles', 'Excellent adhesion'],
    icon: 'spark',
  },
  {
    slug: 'stabilizer-emulsifier-systems',
    title: 'Stabilizer & Emulsifier Systems',
    tag: 'Stability',
    description: 'Texture and stability systems for dairy, beverages, sauces, bakery, frozen foods and meat applications.',
    benefits: ['Improved mouthfeel', 'Water binding', 'Freeze-thaw stability'],
    icon: 'orbit',
  },
  {
    slug: 'marinade-systems',
    title: 'Marinade Systems',
    tag: 'Juiciness',
    description: 'Functional marinades created for chicken, meat, seafood and plant-based proteins.',
    benefits: ['Improved yield', 'Better flavour retention', 'Uniform distribution'],
    icon: 'drop',
  },
  {
    slug: 'coating-solutions',
    title: 'Coating Solutions',
    tag: 'Texture',
    description: 'Complete pre-dust, batter, breader, crumb and tempura systems for crispy, uniform products.',
    benefits: ['Crispy texture', 'Excellent adhesion', 'Improved frying'],
    icon: 'layers',
  },
  {
    slug: 'preservation-systems',
    title: 'Food Preservation Systems',
    tag: 'Shelf life',
    description: 'Food safety and shelf-life solutions for meat, bakery, sauces, mayonnaise, beverages, frozen foods and ready meals.',
    benefits: ['Shelf-life extension', 'Microbial protection', 'Quality retention'],
    icon: 'shield',
  },
  {
    slug: 'colour-solutions',
    title: 'Custom Colour Solutions',
    tag: 'Appearance',
    description: 'Food-grade natural and synthetic colour systems for snacks, sauces, bakery, dairy, beverages, confectionery and meat.',
    benefits: ['Consistent colour', 'Processing stability', 'Custom shades'],
    icon: 'palette',
  },
  {
    slug: 'spices-spice-blends',
    title: 'Spices & Spice Blends',
    tag: 'Aroma',
    description: 'Premium steam-sterilized, ETO-treated and non-ETO spices with customized blends.',
    benefits: ['100% natural options', 'Consistent quality', 'Superior aroma'],
    icon: 'leaf',
  },
]

const capabilities = [
  ['Research & Product Development', 'Customized ingredient systems, new product development, reformulation, cost optimization, benchmarking and shelf-life improvement.'],
  ['Technical & Application Support', 'Technical consultancy, application trials, pilot-scale validation, scale-up support and manufacturing process optimization.'],
  ['Quality, Compliance & Manufacturing', 'Consistent batch-to-batch quality, regulatory documentation, reliable manufacturing and dependable supply.'],
  ['Commercial Excellence', 'Cost optimization, faster commercialization and customer-specific end-to-end technical partnership.'],
]

function Icon({ name }) {
  const common = { width: 28, height: 28, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  const paths = {
    spark: <><path d="m12 3-1.5 4.5L6 9l4.5 1.5L12 15l1.5-4.5L18 9l-4.5-1.5L12 3Z"/><path d="m5 15-.8 2.2L2 18l2.2.8L5 21l.8-2.2L8 18l-2.2-.8L5 15Z"/></>,
    drop: <path d="M12 2.5S6 9 6 14a6 6 0 0 0 12 0c0-5-6-11.5-6-11.5Z"/>,
    layers: <><path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></>,
    palette: <><path d="M12 3a9 9 0 1 0 0 18h1.5a1.5 1.5 0 0 0 0-3H12a2 2 0 0 1 0-4h3a6 6 0 0 0 0-12h-3Z"/><circle cx="7.5" cy="10" r=".5" fill="currentColor"/><circle cx="10" cy="6.5" r=".5" fill="currentColor"/><circle cx="15" cy="7" r=".5" fill="currentColor"/></>,
    orbit: <><circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="9" ry="4"/><ellipse cx="12" cy="12" rx="4" ry="9" transform="rotate(45 12 12)"/></>,
    leaf: <><path d="M20 4s-7 0-11 4-4 11-4 11 7 0 11-4 4-11 4-11Z"/><path d="M5 19 19 5"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    arrow: <><path d="M5 12h14"/><path d="m14 7 5 5-5 5"/></>,
    menu: <><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/></>,
    close: <><path d="m6 6 12 12"/><path d="m18 6-12 12"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.34 1.78.66 2.63a2 2 0 0 1-.45 2.11L8.05 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.32 1.73.54 2.63.66A2 2 0 0 1 22 16.92Z"/>,
    pin: <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    chevron: <path d="m6 9 6 6 6-6"/>,
    home: <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>,
  }
  return <svg {...common}>{paths[name]}</svg>
}

function Header({ currentRoute, onNavigate }) {
  const [open, setOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)

  useEffect(() => {
    const close = () => {
      setOpen(false)
      setActiveDropdown(null)
    }
    window.addEventListener('resize', close)
    return () => window.removeEventListener('resize', close)
  }, [])

  const handleNavClick = (routeType, hash) => (e) => {
    setOpen(false)
    if (onNavigate) {
      e.preventDefault()
      onNavigate(routeType, hash)
    }
  }

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <a className="brand" href="#home" onClick={handleNavClick('home', '#home')} aria-label="Madecaan home">
          <img src="/assets/madecaan-logo.png" alt="Madecaan Food Ingredients" />
        </a>
        <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          <a href="#home" className="nav-icon-link" aria-label="Home" onClick={handleNavClick('home', '#home')}>
            <Icon name="home" />
          </a>
          <a href="#about" onClick={handleNavClick('home', '#about')}>About</a>
          
          <div 
            className={`nav-item-dropdown ${activeDropdown === 'industries' ? 'open' : ''}`}
            onMouseEnter={() => setActiveDropdown('industries')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <a 
              href="#industries" 
              className="dropdown-trigger" 
              onClick={(e) => {
                if (window.innerWidth <= 820) {
                  e.preventDefault()
                  setActiveDropdown(activeDropdown === 'industries' ? null : 'industries')
                } else {
                  handleNavClick('home', '#industries')(e)
                }
              }}
            >
              Industries We Serve <span className="chevron-icon"><Icon name="chevron" /></span>
            </a>
            
            <div className="nav-dropdown-menu industries-dropdown">
              <div className="dropdown-grid-2col">
                {industries.map((ind) => (
                  <a 
                    key={ind.title} 
                    href={`#/${ind.slug ? 'industry/' + ind.slug : 'industries'}`} 
                    className="dropdown-item" 
                    onClick={(e) => { 
                      setActiveDropdown(null)
                      handleNavClick(`industry/${ind.slug}`)(e)
                    }}
                  >
                    <img src={ind.image} alt={ind.title} className="dropdown-item-thumb" />
                    <div className="dropdown-item-info">
                      <span className="dropdown-item-title">{ind.title}</span>
                    </div>
                  </a>
                ))}
              </div>
              <div className="dropdown-minimal-footer">
                <a 
                  href="#industries" 
                  className="dropdown-footer-link"
                  onClick={(e) => {
                    setActiveDropdown(null)
                    handleNavClick('home', '#industries')(e)
                  }}
                >
                  Explore all 10 industries <Icon name="arrow" />
                </a>
              </div>
            </div>
          </div>

          <div 
            className={`nav-item-dropdown ${activeDropdown === 'products' ? 'open' : ''}`}
            onMouseEnter={() => setActiveDropdown('products')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <a 
              href="#products" 
              className="dropdown-trigger" 
              onClick={(e) => {
                if (window.innerWidth <= 820) {
                  e.preventDefault()
                  setActiveDropdown(activeDropdown === 'products' ? null : 'products')
                } else {
                  handleNavClick('home', '#products')(e)
                }
              }}
            >
              Product Portfolio <span className="chevron-icon"><Icon name="chevron" /></span>
            </a>
            
            <div className="nav-dropdown-menu products-dropdown">
              <div className="dropdown-list">
                {portfolio.map((item) => (
                  <a 
                    key={item.title} 
                    href={`#/${item.slug ? 'product/' + item.slug : 'products'}`} 
                    className="dropdown-item" 
                    onClick={(e) => { 
                      setActiveDropdown(null)
                      handleNavClick(`product/${item.slug}`)(e)
                    }}
                  >
                    <img 
                      src={`/assets/prod-${item.slug}.png`} 
                      alt={item.title} 
                      className="dropdown-item-thumb" 
                    />
                    <div className="dropdown-item-info">
                      <span className="dropdown-item-title">{item.title}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <a 
            href="#/capabilities" 
            className={currentRoute === 'capabilities' ? 'active-nav-link' : ''} 
            onClick={handleNavClick('capabilities', '#/capabilities')}
          >
            Capabilities
          </a>
          <a 
            href="#/careers" 
            className={currentRoute === 'careers' ? 'active-nav-link' : ''} 
            onClick={handleNavClick('careers', '#/careers')}
          >
            Careers
          </a>
          <a className="button button-small" href="#contact" onClick={handleNavClick('home', '#contact')}>Contact us</a>
        </nav>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  )
}

function Hero({ onNavigate }) {
  return (
    <section id="home" className="hero section-pad">
      <div className="container">
        <div className="hero-card">
          <div className="hero-copy">
            <div className="hero-eyebrow-wrap animate-fade-up-1">
              <span className="eyebrow-badge">
                <span className="pulse-live-dot" />
                Food Ingredient Innovation
              </span>
            </div>
            
            <h1 className="animate-fade-up-2">
              Where exceptional taste<br />
              <span>meets brilliant innovation.</span>
            </h1>
            
            <p className="hero-subtext animate-fade-up-3">
              Customized ingredient systems, functional marinades, precision seasonings, and technical R&amp;D expertise for global food manufacturers, QSR chains, and private labels.
            </p>
            
            <div className="hero-actions animate-fade-up-4">
              <a 
                className="button button-hero" 
                href="#products"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault()
                    onNavigate('home', '#products')
                  }
                }}
              >
                Explore Portfolio <Icon name="arrow" />
              </a>
              <a 
                className="text-link hero-discover-link" 
                href="#about"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault()
                    onNavigate('home', '#about')
                  }
                }}
              >
                Discover Madecaan &rarr;
              </a>
            </div>

            <div className="hero-metrics animate-fade-up-5" aria-label="Key qualities">
              <div className="metric-chip">
                <strong>End-to-End</strong>
                <span>Product R&amp;D Support</span>
              </div>
              <div className="metric-chip">
                <strong>Customized</strong>
                <span>Tailored Formulations</span>
              </div>
              <div className="metric-chip">
                <strong>MNC Grade</strong>
                <span>Certified Manufacturing</span>
              </div>
            </div>
          </div>

          <div className="hero-visual animate-scale-in">
            <div className="hero-aura-glow" />
            <img src="/assets/hero-food.png" alt="A selection of flavour-rich food applications enhanced by Madecaan" className="hero-main-img" />
            
            {/* Interactive Floating Glass Pills */}
            <div className="hero-floating-pills float-anim-1">
              <span className="pill-item"><span className="dot dot-taste" /> Taste &amp; Flavor</span>
              <span className="pill-item"><span className="dot dot-texture" /> Crisp Texture</span>
            </div>
            <div className="hero-floating-pills float-anim-2">
              <span className="pill-item"><span className="dot dot-juiciness" /> Juiciness</span>
              <span className="pill-item"><span className="dot dot-shelf" /> Shelf-Life Tech</span>
            </div>

            {/* MNC Quality Live Badge */}
            <div className="hero-live-badge">
              <div className="badge-icon-box">
                <Icon name="shield" />
              </div>
              <div>
                <strong>ISO 22000 &amp; FSSAI</strong>
                <small>Global Compliance Standard</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section section-white">
      <div className="container split-grid">
        <div className="section-copy">
          <p className="eyebrow">Your trusted partner</p>
          <h2>Food ideas transformed into <span>commercial success.</span></h2>
          <p>Madecaan Food Ingredients partners with R&amp;D and production teams to engineer customized solutions that optimize taste, texture, appearance, functionality and manufacturing efficiency.</p>
          <p>From concept formulation and pilot trials to scale-up and full commercial production, the focus remains on quality, adaptability and long-term market value.</p>
          <ul className="check-list">
            <li><Icon name="check" /> Customized ingredient systems and formulations</li>
            <li><Icon name="check" /> Technical application trials and scale-up support</li>
            <li><Icon name="check" /> Consistent quality and dependable supply</li>
            <li><Icon name="check" /> Regulatory and documentation support</li>
          </ul>
        </div>
        <div className="image-stack" aria-label="Madecaan application sectors">
          <img className="image-main" src="/assets/about-culinary.png" alt="Culinary sauces and ingredient solutions" />
          <img className="image-small top" src="/assets/about-lab.png" alt="Food science R&D formulation laboratory" />
          <img className="image-small bottom" src="/assets/about-natural.png" alt="Natural health and nutrition ingredients" />
          <div className="experience-card"><strong>Global</strong><span>Food &amp; beverage application support</span></div>
        </div>
      </div>
    </section>
  )
}

function Industries({ onNavigate }) {
  return (
    <section id="industries" className="section section-tint">
      <div className="container">
        <div className="section-heading center-heading">
          <p className="eyebrow">Industries we serve</p>
          <h2>Explore <span>Our Extensive Range</span> of<br />Food Ingredients and Taste Solutions</h2>
        </div>
        <div className="range-grid">
          {industries.map((item) => (
            <a 
              href={`#/${item.slug ? 'industry/' + item.slug : 'industries'}`} 
              className="range-card" 
              key={item.title}
              onClick={(e) => {
                if (item.slug && onNavigate) {
                  e.preventDefault()
                  onNavigate(`industry/${item.slug}`)
                }
              }}
            >
              <img className="range-card-bg" src={item.image} alt={item.title} />
              <div className="range-card-overlay">
                <h3>{item.title}</h3>
                <span className="range-card-link">Explore <Icon name="arrow" /></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function Products({ onNavigate }) {
  return (
    <section id="products" className="section section-dark">
      <div className="container">
        <div className="section-heading row-heading light">
          <div>
            <p className="eyebrow">Our product portfolio</p>
            <h2>Ingredient systems for <span>better food.</span></h2>
          </div>
          <p>Dry and liquid systems designed to deliver consistent taste, exceptional flavour, texture, stability and product quality.</p>
        </div>
        <div className="portfolio-layout">
          <div className="portfolio-feature">
            <img src="/assets/portfolio-food.png" alt="Food applications enhanced by Madecaan ingredient systems" />
            <div className="portfolio-overlay">
              <span>Application-led development</span>
              <h3>From bench formulation to commercial scale.</h3>
            </div>
          </div>
          <div className="portfolio-list">
            {portfolio.map((item) => (
              <article 
                className="portfolio-card clickable-card" 
                key={item.title}
                onClick={(e) => {
                  if (item.slug && onNavigate) {
                    onNavigate(`product/${item.slug}`)
                  }
                }}
              >
                <div className="icon-box"><Icon name={item.icon} /></div>
                <div className="portfolio-card-copy">
                  <span className="product-tag">{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="benefits">{item.benefits.map(benefit => <span key={benefit}>{benefit}</span>)}</div>
                  <span className="card-explore-link">Explore Solutions &rarr;</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Capabilities({ onExploreMore }) {
  return (
    <section id="capabilities" className="section section-white">
      <div className="container capabilities-layout">
        <div className="capability-intro">
          <p className="eyebrow">Core capabilities &amp; services</p>
          <h2>Built to move products from <span>idea to market.</span></h2>
          <p>Madecaan combines technical expertise, innovative product development and reliable manufacturing to help customers launch with confidence.</p>
          <a className="button" href="#/capabilities" onClick={(e) => { e.preventDefault(); if (onExploreMore) onExploreMore(); }}>
            Explore Detailed Capabilities <Icon name="arrow" />
          </a>
        </div>
        <div className="capability-list">
          {capabilities.map(([title, text], index) => (
            <article key={title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Commitment() {
  return (
    <section className="commitment">
      <div className="commitment-bg" />
      <div className="container commitment-content">
        <div>
          <p className="eyebrow">Our commitment</p>
          <h2>Long-term partnerships built on <span>trust and shared success.</span></h2>
        </div>
        <div className="commitment-points">
          {['Innovative and customized solutions', 'Consistent quality and reliable supply', 'Technical expertise and application knowledge', 'Food safety, compliance and product integrity'].map(point => <p key={point}><Icon name="check" />{point}</p>)}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="container contact-card">
        <div>
          <p className="eyebrow">Let’s create the future of food together</p>
          <h2>Bring your next ingredient challenge to <span>Madecaan.</span></h2>
          <p>From concept development and customized formulation to pilot trials, scale-up and commercial production.</p>
          <div className="contact-links">
            <div className="branch-card">
              <span className="branch-title">India (Headquarters)</span>
              <div className="branch-details">
                <a href="mailto:sales@madecaan.com"><Icon name="mail"/><span><small>Email</small>sales@madecaan.com</span></a>
                <a href="tel:+918891486444"><Icon name="phone"/><span><small>Phone</small>+91 8891 486 444</span></a>
                <a href="https://maps.google.com/?q=Arookutty+Cherthala+Alleppey+Kerala+688535" target="_blank" rel="noreferrer"><Icon name="pin"/><span><small>Location</small>Arookutty, Cherthala, Alleppey, Kerala 688535, India</span></a>
              </div>
            </div>

            <div className="branch-card">
              <span className="branch-title">Ghana Branch</span>
              <div className="branch-details">
                <a href="mailto:saleswa@madecaan.com"><Icon name="mail"/><span><small>Email</small>saleswa@madecaan.com</span></a>
                <a href="tel:+233553088010"><Icon name="phone"/><span><small>Phone</small>+233 55 30 880 10</span></a>
                <a href="https://maps.google.com/?q=32+Anyemi+Kpakpa+Street+5th+Crescent+Street+Asylum+Down+Accra+Ghana" target="_blank" rel="noreferrer"><Icon name="pin"/><span><small>Location</small>32 Anyemi Kpakpa Street, 5th Crescent Street, Asylum Down, Accra, Ghana</span></a>
              </div>
            </div>
          </div>
        </div>
        <form className="contact-form" action="mailto:sales@madecaan.com" method="post" encType="text/plain">
          <label>Name<input name="name" type="text" placeholder="Your name" required /></label>
          <label>Work email<input name="email" type="email" placeholder="name@company.com" required /></label>
          <label>How can we help?<textarea name="message" rows="4" placeholder="Tell us about your product or application" required /></label>
          <button className="button" type="submit">Send enquiry <Icon name="arrow" /></button>
        </form>
      </div>
    </section>
  )
}

function Footer({ onNavigate }) {
  const handleNavClick = (routeType, hash) => (e) => {
    if (onNavigate) {
      e.preventDefault()
      onNavigate(routeType, hash)
    }
  }

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand"><img src="/assets/madecaan-logo-dark.png" alt="Madecaan"/><p>Innovative ingredient solutions for the global food and beverage industry.</p></div>
        <div><h4>Solutions</h4><a href="#products" onClick={handleNavClick('home', '#products')}>Seasoning systems</a><a href="#products" onClick={handleNavClick('home', '#products')}>Marinade systems</a><a href="#products" onClick={handleNavClick('home', '#products')}>Coating solutions</a><a href="#products" onClick={handleNavClick('home', '#products')}>Preservation systems</a></div>
        <div><h4>Company</h4><a href="#about" onClick={handleNavClick('home', '#about')}>About us</a><a href="#industries" onClick={handleNavClick('home', '#industries')}>Industries We Serve</a><a href="#/capabilities" onClick={handleNavClick('capabilities', '#/capabilities')}>Capabilities</a><a href="#/careers" onClick={handleNavClick('careers', '#/careers')}>Careers</a><a href="#contact" onClick={handleNavClick('home', '#contact')}>Contact</a></div>
        <div className="footer-contact-col">
          <h4>Contact & Locations</h4>
          <div className="footer-branch">
            <span className="footer-branch-name">India (Headquarters)</span>
            <a href="mailto:sales@madecaan.com">sales@madecaan.com</a>
            <a href="tel:+918891486444">+91 8891 486 444</a>
            <p>Arookutty, Cherthala, Alleppey, Pin: 688535, Kerala, India</p>
          </div>
          <div className="footer-branch">
            <span className="footer-branch-name">Ghana Branch</span>
            <a href="mailto:saleswa@madecaan.com">saleswa@madecaan.com</a>
            <a href="tel:+233553088010">+233 55 30 880 10</a>
            <p>32 Anyemi Kpakpa Street, 5th Crescent Street, Asylum Down, Accra, Ghana</p>
          </div>
        </div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Madecaan Food Ingredients Pvt Ltd.</span><span>Creating Great Taste · Enhancing Quality · Delivering Innovation</span></div>
    </footer>
  )
}

export default function App() {
  const [route, setRoute] = useState(() => {
    const hash = window.location.hash
    if (hash.startsWith('#/industry/')) return hash.replace('#/', '')
    if (hash.startsWith('#/product/')) return hash.replace('#/', '')
    if (hash === '#/capabilities' || hash === '#capabilities-page') return 'capabilities'
    if (hash === '#/careers' || hash === '#careers-page') return 'careers'
    return 'home'
  })

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash
      if (hash.startsWith('#/industry/')) {
        setRoute(hash.replace('#/', ''))
      } else if (hash.startsWith('#/product/')) {
        setRoute(hash.replace('#/', ''))
      } else if (hash === '#/capabilities' || hash === '#capabilities-page') {
        setRoute('capabilities')
      } else if (hash === '#/careers' || hash === '#careers-page') {
        setRoute('careers')
      } else {
        setRoute('home')
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const navigateTo = (path, hashTarget) => {
    if (path.startsWith('industry/')) {
      window.location.hash = `#/${path}`
      setRoute(path)
      window.scrollTo(0, 0)
    } else if (path.startsWith('product/')) {
      window.location.hash = `#/${path}`
      setRoute(path)
      window.scrollTo(0, 0)
    } else if (path === 'capabilities') {
      window.location.hash = '#/capabilities'
      setRoute('capabilities')
      window.scrollTo(0, 0)
    } else if (path === 'careers') {
      window.location.hash = '#/careers'
      setRoute('careers')
      window.scrollTo(0, 0)
    } else {
      if (route !== 'home') {
        setRoute('home')
        window.location.hash = hashTarget || '#home'
        setTimeout(() => {
          if (hashTarget) {
            const el = document.querySelector(hashTarget)
            if (el) el.scrollIntoView({ behavior: 'smooth' })
          }
        }, 50)
      } else if (hashTarget) {
        window.location.hash = hashTarget
        const el = document.querySelector(hashTarget)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <>
      <Header currentRoute={route} onNavigate={navigateTo} />
      <main>
        {route.startsWith('industry/') ? (
          <IndustryDetailPage 
            industrySlug={route.replace('industry/', '')} 
            onNavigate={navigateTo} 
          />
        ) : route.startsWith('product/') ? (
          <ProductDetailPage 
            productSlug={route.replace('product/', '')} 
            onNavigate={navigateTo} 
          />
        ) : route === 'capabilities' ? (
          <CapabilitiesPage />
        ) : route === 'careers' ? (
          <CareersPage />
        ) : (
          <>
            <Hero onNavigate={navigateTo} />
            <About />
            <Industries onNavigate={navigateTo} />
            <Products onNavigate={navigateTo} />
            <Capabilities onExploreMore={() => navigateTo('capabilities')} />
            <Commitment />
            <Contact />
          </>
        )}
      </main>
      <Footer onNavigate={navigateTo} />
    </>
  )
}
