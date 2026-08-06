import React, { useEffect } from 'react'

function Icon({ name }) {
  const common = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  const paths = {
    spark: <><path d="m12 3-1.5 4.5L6 9l4.5 1.5L12 15l1.5-4.5L18 9l-4.5-1.5L12 3Z"/><path d="m5 15-.8 2.2L2 18l2.2.8L5 21l.8-2.2L8 18l-2.2-.8L5 15Z"/></>,
    drop: <path d="M12 2.5S6 9 6 14a6 6 0 0 0 12 0c0-5-6-11.5-6-11.5Z"/>,
    layers: <><path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    arrow: <><path d="M5 12h14"/><path d="m14 7 5 5-5 5"/></>,
    orbit: <><circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="9" ry="4"/><ellipse cx="12" cy="12" rx="4" ry="9" transform="rotate(45 12 12)"/></>,
    leaf: <><path d="M20 4s-7 0-11 4-4 11-4 11 7 0 11-4 4-11 4-11Z"/><path d="M5 19 19 5"/></>,
  }
  return <svg {...common}>{paths[name] || paths.spark}</svg>
}

const detailedCapabilities = [
  {
    id: 'rd',
    number: '01',
    title: 'Research & Product Development',
    subtitle: 'From bench-scale innovation to custom taste & texture formulations',
    description: 'Our state-of-the-art R&D laboratory combines analytical science with sensory expertise to create unique ingredient profiles tailored to your specific application requirements.',
    image: '/assets/about-lab.png',
    tag: 'R&D & Formulation',
    icon: 'spark',
    features: [
      { title: 'Custom Flavor & Seasoning Matching', detail: 'Precision matching and custom profile creation for dry seasonings, marinades, glazes, and savory liquid systems.' },
      { title: 'Texture & Rheology Optimization', detail: 'Tailored stabilizer, emulsifier, and hydrocolloid systems for optimum mouthfeel, viscosity, and freeze-thaw stability.' },
      { title: 'Clean Label & Natural Reformulation', detail: 'Replacing synthetic additives with natural spice extracts, plant proteins, and organic preservation systems.' },
      { title: 'Shelf-Life Extension & Microbial Control', detail: 'Advanced natural and functional preservative systems to extend freshness and maintain food safety.' },
      { title: 'Cost & Yield Optimization', detail: 'Re-engineering formulations to reduce raw material costs while enhancing culinary performance and yield.' },
    ],
  },
  {
    id: 'support',
    number: '02',
    title: 'Technical & Application Support',
    subtitle: 'Culinary application trials, pilot plant validation, and process scaling',
    description: 'We don’t just supply ingredients; we work side-by-side with your technical and culinary teams in our dedicated application kitchen and pilot facility to validate performance under real processing conditions.',
    image: '/assets/about-culinary.png',
    tag: 'Application Kitchen',
    icon: 'drop',
    features: [
      { title: 'In-House Application Kitchen Trials', detail: 'Simulating commercial cooking, baking, frying, and retorting environments to test ingredient performance.' },
      { title: 'Meat & Protein Processing Solutions', detail: 'Functional marinades, brine injection systems, and binders for poultry, seafood, red meat, and plant-based alternatives.' },
      { title: 'Snack & Bakery Seasoning Adhesion', detail: 'Optimizing oil and dry seasoning slurry application for chips, extruded snacks, nuts, and crackers.' },
      { title: 'Sauce, Beverage & Dairy Emulsions', detail: 'Preventing phase separation, syneresis, and sedimentation in ambient and refrigerated liquids.' },
      { title: 'Commercial Scale-Up Guidance', detail: 'On-site technical support during plant trials to ensure smooth transition from lab bench to full factory production.' },
    ],
  },
  {
    id: 'quality',
    number: '03',
    title: 'Quality, Compliance & Food Safety',
    subtitle: 'Uncompromising quality standards and full regulatory transparency',
    description: 'Every ingredient system manufactured at Madecaan strictly complies with global food safety standards, complete batch traceability, and comprehensive analytical quality controls.',
    image: '/assets/about-natural.png',
    tag: 'Food Safety & Standards',
    icon: 'shield',
    features: [
      { title: 'ISO & FSSAI Certified Infrastructure', detail: 'Strict adherence to Good Manufacturing Practices (GMP) and Hazard Analysis Critical Control Point (HACCP) protocols.' },
      { title: 'Full Traceability & Batch Certification', detail: 'Comprehensive Certificates of Analysis (CoA), allergen declarations, and non-GMO documentation for every shipment.' },
      { title: 'Non-ETO & Steam Sterilized Spices', detail: 'Ensuring low microbiological counts in raw spices through eco-friendly steam sterilization without chemical residue.' },
      { title: 'Microbiological & Heavy Metal Testing', detail: 'Rigorous in-house and third-party laboratory verification for safety, purity, and active spice oil content.' },
    ],
  },
  {
    id: 'commercial',
    number: '04',
    title: 'Commercial Excellence & Manufacturing',
    subtitle: 'Agile production, flexible batch sizes, and reliable supply chain',
    description: 'Designed for agility and efficiency, our production facilities accommodate custom order quantities from pilot batches to multi-ton industrial commercial orders with short lead times.',
    image: '/assets/portfolio-food.png',
    tag: 'Agile Manufacturing',
    icon: 'layers',
    features: [
      { title: 'Flexible Production Scale', detail: 'Handling custom small-batch specialized runs as well as high-capacity bulk commercial production.' },
      { title: 'Customized Industrial Packaging', detail: 'Available in food-grade moisture-barrier bags, pails, drums, or bulk containers tailored to your plant handling requirements.' },
      { title: 'Just-in-Time Logistics & Dependable Supply', detail: 'Integrated supply chain planning ensuring uninterrupted ingredient availability for continuous factory operation.' },
      { title: 'Dedicated Technical Account Management', detail: 'Direct access to experienced food technologist key account managers for quick response times.' },
    ],
  },
]

const processSteps = [
  { step: '01', title: 'Requirement & Briefing', desc: 'Detailed discussion of taste profile, target cost, shelf-life goals, and processing equipment constraints.' },
  { step: '02', title: 'Lab Formulation', desc: 'R&D scientists formulate bench-scale prototypes using premium ingredients and specialized blends.' },
  { step: '03', title: 'Application Kitchen Testing', desc: 'Rigorous sensory and application trials in real food matrices (frying, baking, retorting, freezing).' },
  { step: '04', title: 'Pilot & Factory Scale-Up', desc: 'Validation of ingredient performance on client commercial production lines with on-site technical support.' },
  { step: '05', title: 'Commercial Supply & Ongoing R&D', desc: 'Routine quality-controlled batch manufacturing, documentation delivery, and continuous improvement.' },
]

export default function CapabilitiesPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="capabilities-page">
      {/* Hero Section */}
      <section className="cap-hero section-pad">
        <div className="container">
          <div className="cap-hero-card">
            <div className="cap-hero-copy">
              <span className="eyebrow">Technical Infrastructure &amp; Innovation</span>
              <h1>State-of-the-Art <span>Capabilities &amp; Services</span></h1>
              <p>
                From initial bench formulation and sensory optimization to pilot-scale testing and commercial manufacturing, Madecaan provides end-to-end technical partnership for food and beverage manufacturers.
              </p>
              <div className="cap-hero-stats">
                <div className="cap-stat">
                  <strong>100+</strong>
                  <span>Custom Formulations / Yr</span>
                </div>
                <div className="cap-stat">
                  <strong>100%</strong>
                  <span>Batch Consistency</span>
                </div>
                <div className="cap-stat">
                  <strong>FSSAI &amp; ISO</strong>
                  <span>Certified Standards</span>
                </div>
              </div>
            </div>
            <div className="cap-hero-visual">
              <img src="/assets/about-lab.png" alt="Madecaan Food R&D Laboratory" className="cap-hero-img-main" />
              <div className="cap-visual-badge">
                <Icon name="spark" />
                <div>
                  <strong>Application-Led Innovation</strong>
                  <small>Precision Food Science</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Capabilities Elaborated */}
      <section className="section section-white">
        <div className="container">
          <div className="section-head text-center">
            <p className="eyebrow">Comprehensive Expertise</p>
            <h2>Our Core <span>Capabilities</span></h2>
            <p className="section-desc">
              Explore how our specialized R&amp;D, application trial kitchens, regulatory rigor, and agile manufacturing drive commercial success for our partners.
            </p>
          </div>

          <div className="cap-pillars-list">
            {detailedCapabilities.map((pillar, idx) => (
              <article key={pillar.id} id={pillar.id} className={`cap-pillar-card ${idx % 2 === 1 ? 'reverse' : ''}`}>
                <div className="cap-pillar-image-wrap">
                  <img src={pillar.image} alt={pillar.title} />
                  <span className="cap-pillar-num">{pillar.number}</span>
                  <span className="cap-pillar-tag">{pillar.tag}</span>
                </div>
                <div className="cap-pillar-content">
                  <div className="cap-pillar-header">
                    <span className="cap-icon-box"><Icon name={pillar.icon} /></span>
                    <div>
                      <h2>{pillar.title}</h2>
                      <p className="cap-subtitle">{pillar.subtitle}</p>
                    </div>
                  </div>
                  <p className="cap-description">{pillar.description}</p>
                  <div className="cap-features-grid">
                    {pillar.features.map((feat) => (
                      <div key={feat.title} className="cap-feature-item">
                        <div className="cap-check-icon"><Icon name="check" /></div>
                        <div>
                          <strong>{feat.title}</strong>
                          <p>{feat.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Development Workflow */}
      <section className="section cap-workflow-section">
        <div className="container">
          <div className="section-head text-center">
            <p className="eyebrow">Structured Technical Partnership</p>
            <h2>Our Collaborative <span>Development Process</span></h2>
            <p className="section-desc">A proven 5-step methodology that takes your product idea from concept formulation to seamless commercial production.</p>
          </div>

          <div className="workflow-steps-grid">
            {processSteps.map((s) => (
              <div key={s.step} className="workflow-step-card">
                <span className="step-badge">{s.step}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities CTA Banner */}
      <section className="section cap-cta-section">
        <div className="container">
          <div className="cap-cta-card">
            <div>
              <p className="eyebrow">Have a Custom Ingredient Challenge?</p>
              <h2>Partner with Madecaan's <span>Technical Team Today</span></h2>
              <p>Discuss your formulation requirements, request application trials, or order sample kits with our technical experts.</p>
            </div>
            <a className="button button-large" href="/#contact">
              Initiate Technical Trial <Icon name="arrow" />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
