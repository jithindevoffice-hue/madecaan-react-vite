import { useEffect, useState } from 'react'

const industries = [
  { title: 'Food Processing', subtitle: 'Industrial ingredient systems', image: '/assets/food-processing.webp' },
  { title: 'Food Service', subtitle: 'HoReCa & QSR applications', image: '/assets/food-service.webp' },
  { title: 'Meat, Poultry & Seafood', subtitle: 'Processing and value addition', image: '/assets/meat-seafood.webp' },
  { title: 'Sauces & Culinary', subtitle: 'Condiments, gravies and cooking systems', image: '/assets/sauces.webp' },
  { title: 'Convenience Foods', subtitle: 'Ready-to-eat and ready-to-cook', image: '/assets/convenience.webp' },
  { title: 'Health & Nutrition', subtitle: 'Functional food solutions', image: '/assets/health.webp' },
  { title: 'Noodle, Pasta & Cereal', subtitle: 'Taste, texture and stability', image: '/assets/pasta.webp' },
  { title: 'Dairy & Beverage', subtitle: 'Smoothness, body and shelf life', image: '/assets/dairy.webp' },
]

const portfolio = [
  {
    title: 'Seasoning Systems',
    tag: 'Taste',
    description: 'Customized dry and liquid seasoning systems for gravy, curry, rice, snacks, noodles, pasta, baked foods and regional flavours.',
    benefits: ['Consistent flavour', 'Customized profiles', 'Excellent adhesion'],
    icon: 'spark',
  },
  {
    title: 'Marinade Systems',
    tag: 'Juiciness',
    description: 'Functional marinades created for chicken, meat, seafood and plant-based proteins.',
    benefits: ['Improved yield', 'Better flavour retention', 'Uniform distribution'],
    icon: 'drop',
  },
  {
    title: 'Coating Solutions',
    tag: 'Texture',
    description: 'Complete pre-dust, batter, breader, crumb and tempura systems for crispy, uniform products.',
    benefits: ['Crispy texture', 'Excellent adhesion', 'Improved frying'],
    icon: 'layers',
  },
  {
    title: 'Food Preservation Systems',
    tag: 'Shelf life',
    description: 'Food safety and shelf-life solutions for meat, bakery, sauces, mayonnaise, beverages, frozen foods and ready meals.',
    benefits: ['Shelf-life extension', 'Microbial protection', 'Quality retention'],
    icon: 'shield',
  },
  {
    title: 'Custom Colour Solutions',
    tag: 'Appearance',
    description: 'Food-grade natural and synthetic colour systems for snacks, sauces, bakery, dairy, beverages, confectionery and meat.',
    benefits: ['Consistent colour', 'Processing stability', 'Custom shades'],
    icon: 'palette',
  },
  {
    title: 'Stabilizer & Emulsifier Systems',
    tag: 'Stability',
    description: 'Texture and stability systems for dairy, beverages, sauces, bakery, frozen foods and meat applications.',
    benefits: ['Improved mouthfeel', 'Water binding', 'Freeze-thaw stability'],
    icon: 'orbit',
  },
  {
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
  }
  return <svg {...common}>{paths[name]}</svg>
}

function Header() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const close = () => setOpen(false)
    window.addEventListener('resize', close)
    return () => window.removeEventListener('resize', close)
  }, [])
  const links = [['Home', '#home'], ['About', '#about'], ['Industries', '#industries'], ['Products', '#products'], ['Capabilities', '#capabilities']]
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <a className="brand" href="#home" aria-label="Madecaan home">
          <img src="/assets/madecaan-logo.webp" alt="Madecaan Food Ingredients" />
        </a>
        <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <a className="button button-small" href="#contact" onClick={() => setOpen(false)}>Contact us</a>
        </nav>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="hero section-pad">
      <div className="container">
        <div className="hero-card">
          <div className="hero-copy">
            <p className="eyebrow">Food ingredient innovation</p>
            <h1>Creating great taste.<br/><span>Delivering innovation.</span></h1>
            <p>Customized ingredient systems and technical expertise for food manufacturers, meat processors, beverage brands, HoReCa chains and private labels.</p>
            <div className="hero-actions">
              <a className="button" href="#products">Explore solutions <Icon name="arrow" /></a>
              <a className="text-link" href="#about">Discover Madecaan</a>
            </div>
            <div className="hero-metrics" aria-label="Key qualities">
              <div><strong>End-to-end</strong><span>Product support</span></div>
              <div><strong>Customized</strong><span>Formulations</span></div>
              <div><strong>Reliable</strong><span>Manufacturing</span></div>
            </div>
          </div>
          <div className="hero-visual">
            <img src="/assets/hero-food.webp" alt="A selection of flavour-rich food applications" />
            <div className="floating-card"><span>Texture</span><span>Smoothness</span><span>Aroma</span><span>Appearance</span></div>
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
          <img className="image-main" src="/assets/sauces.webp" alt="Sauces and culinary ingredient applications" />
          <img className="image-small top" src="/assets/food-processing.webp" alt="Food processing facility" />
          <img className="image-small bottom" src="/assets/health.webp" alt="Health and nutrition ingredients" />
          <div className="experience-card"><strong>Global</strong><span>Food &amp; beverage application support</span></div>
        </div>
      </div>
    </section>
  )
}

function Industries() {
  return (
    <section id="industries" className="section section-tint">
      <div className="container">
        <div className="section-heading row-heading">
          <div>
            <p className="eyebrow">Industries we serve</p>
            <h2>Solutions shaped around your <span>market.</span></h2>
          </div>
          <p>Technical systems tailored to the unique requirements of food and beverage sectors worldwide.</p>
        </div>
        <div className="industry-grid">
          {industries.map((industry, index) => (
            <article className="industry-card" key={industry.title}>
              <div className="industry-image"><img src={industry.image} alt="" /></div>
              <div className="industry-content"><span>{String(index + 1).padStart(2, '0')}</span><h3>{industry.title}</h3><p>{industry.subtitle}</p></div>
              <a href="#contact" aria-label={`Enquire about ${industry.title}`}><Icon name="arrow" /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Products() {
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
            <img src="/assets/portfolio-food.webp" alt="Food applications enhanced by Madecaan ingredient systems" />
            <div className="portfolio-overlay">
              <span>Application-led development</span>
              <h3>From bench formulation to commercial scale.</h3>
            </div>
          </div>
          <div className="portfolio-list">
            {portfolio.map((item) => (
              <article className="portfolio-card" key={item.title}>
                <div className="icon-box"><Icon name={item.icon} /></div>
                <div className="portfolio-card-copy">
                  <span className="product-tag">{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="benefits">{item.benefits.map(benefit => <span key={benefit}>{benefit}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Capabilities() {
  return (
    <section id="capabilities" className="section section-white">
      <div className="container capabilities-layout">
        <div className="capability-intro">
          <p className="eyebrow">Core capabilities &amp; services</p>
          <h2>Built to move products from <span>idea to market.</span></h2>
          <p>Madecaan combines technical expertise, innovative product development and reliable manufacturing to help customers launch with confidence.</p>
          <a className="button" href="#contact">Start a discussion <Icon name="arrow" /></a>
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
            <a href="mailto:sales@madecaan.com"><Icon name="mail"/><span><small>Email</small>sales@madecaan.com</span></a>
            <a href="tel:+918891486444"><Icon name="phone"/><span><small>Phone</small>+91 8891 486 444</span></a>
            <a href="https://maps.google.com/?q=Arookutty+Cherthala+Alleppey+Kerala+688535" target="_blank" rel="noreferrer"><Icon name="pin"/><span><small>Location</small>Arookutty, Cherthala, Alleppey, Kerala</span></a>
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

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand"><img src="/assets/madecaan-logo.webp" alt="Madecaan"/><p>Innovative ingredient solutions for the global food and beverage industry.</p></div>
        <div><h4>Solutions</h4><a href="#products">Seasoning systems</a><a href="#products">Marinade systems</a><a href="#products">Coating solutions</a><a href="#products">Preservation systems</a></div>
        <div><h4>Company</h4><a href="#about">About us</a><a href="#industries">Industries</a><a href="#capabilities">Capabilities</a><a href="#contact">Contact</a></div>
        <div><h4>Contact</h4><a href="mailto:sales@madecaan.com">sales@madecaan.com</a><a href="tel:+918891486444">+91 8891 486 444</a><p>Arookutty, Cherthala, Alleppey, Pin: 688535, Kerala, India</p></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Madecaan Food Ingredients Pvt Ltd.</span><span>Creating Great Taste · Enhancing Quality · Delivering Innovation</span></div>
    </footer>
  )
}

export default function App() {
  return <><Header/><main><Hero/><About/><Industries/><Products/><Capabilities/><Commitment/><Contact/></main><Footer/></>
}
