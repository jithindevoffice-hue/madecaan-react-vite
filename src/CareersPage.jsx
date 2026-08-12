import React, { useState, useEffect } from 'react'
import imgCareersHero from './assets/careers/careers-hero.webp'
import imgCareersCulture from './assets/careers/careers-culture.webp'

function Icon({ name }) {
  const common = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  const paths = {
    spark: <><path d="m12 3-1.5 4.5L6 9l4.5 1.5L12 15l1.5-4.5L18 9l-4.5-1.5L12 3Z"/><path d="m5 15-.8 2.2L2 18l2.2.8L5 21l.8-2.2L8 18l-2.2-.8L5 15Z"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    arrow: <><path d="M5 12h14"/><path d="m14 7 5 5-5 5"/></>,
    briefcase: <><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></>,
    mapPin: <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    clock: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
    users: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
    award: <><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></>,
    heart: <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>,
    send: <><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></>,
  }
  return <svg {...common}>{paths[name] || paths.spark}</svg>
}

const openPositions = [
  {
    id: 'rd-tech',
    title: 'Senior Food Technologist (R&D & Formulations)',
    department: 'R&D & Science',
    location: 'Arookutty, Kerala (R&D Center)',
    type: 'Full-time',
    experience: '4 - 7 Years',
    summary: 'Lead formulation development for dry seasoning blends, hydrocolloid stabilizer systems, and custom flavor infusions for industrial food processors.',
    responsibilities: [
      'Formulate and benchmark new ingredient systems for meat, snacks, beverages, and culinary applications.',
      'Conduct shelf-life studies, rheological evaluations, and texture profile analysis.',
      'Collaborate with client R&D teams during pilot-scale application trials.',
      'Ensure compliance with FSSAI, ISO, and international food regulatory guidelines.',
    ],
  },
  {
    id: 'culinary-spec',
    title: 'Culinary Application Specialist (HoReCa & QSR)',
    department: 'Culinary Application',
    location: 'Arookutty, Kerala (Application Kitchen)',
    type: 'Full-time',
    experience: '3 - 5 Years',
    summary: 'Combine culinary expertise with food science to develop chef-standard sauces, marinades, and seasoning solutions for major QSR and hotel chains.',
    responsibilities: [
      'Develop innovative recipe concepts using Madecaan ingredient systems.',
      'Host sensory evaluation sessions and live cooking demonstrations for corporate clients.',
      'Optimize marinade yield, crispness, and flavor delivery in deep-frying and retorting operations.',
      'Provide on-site culinary technical support for QSR menu launches.',
    ],
  },
  {
    id: 'qa-exec',
    title: 'Quality Assurance & Regulatory Executive',
    department: 'Operations & Quality',
    location: 'Arookutty, Kerala (Manufacturing Plant)',
    type: 'Full-time',
    experience: '2 - 4 Years',
    summary: 'Maintain uncompromised batch quality, conduct microbiological & chemical testing, and manage regulatory documentation across raw materials and finished goods.',
    responsibilities: [
      'Perform routine in-house raw material and finished blend analytical testing (moisture, oil content, microbial counts).',
      'Manage HACCP, GMP, FSSAI, and ISO audit documentation.',
      'Issue Certificates of Analysis (CoA) and allergen compliance certificates for every dispatch.',
      'Coordinate vendor quality audits and raw material quality verification.',
    ],
  },
  {
    id: 'tech-sales',
    title: 'Technical Sales Manager (B2B Food Ingredients)',
    department: 'Technical Sales',
    location: 'South India / Hybrid',
    type: 'Full-time',
    experience: '4 - 8 Years',
    summary: 'Drive strategic growth with food manufacturers, snack producers, and beverage processors across South India by pairing technical solutions with client needs.',
    responsibilities: [
      'Identify and cultivate strategic partnerships with R&D and procurement heads in food manufacturing companies.',
      'Present custom ingredient solutions and coordinate technical application trials with our R&D team.',
      'Manage commercial negotiations, annual ingredient contracts, and monthly volume forecasts.',
      'Gather market intelligence on flavor trends, competitor benchmarks, and industry shifts.',
    ],
  },
  {
    id: 'prod-eng',
    title: 'Production & Process Optimization Engineer',
    department: 'Operations & Quality',
    location: 'Arookutty, Kerala',
    type: 'Full-time',
    experience: '3 - 6 Years',
    summary: 'Oversee automated dry blending, liquid processing, and packaging lines to maximize operational efficiency and maintain strict batch consistency.',
    responsibilities: [
      'Optimize mixing sequences, batch cycle times, and yield efficiency across production lines.',
      'Implement preventive maintenance routines for high-speed blending and packaging equipment.',
      'Drive continuous process improvements adhering to lean manufacturing and 5S standards.',
      'Supervise plant operators and enforce strict hygiene and safety protocols.',
    ],
  },
]

export default function CareersPage() {
  const [selectedDept, setSelectedDept] = useState('All')
  const [appliedRole, setAppliedRole] = useState('')
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    experience: '3-5 years',
    position: '',
    resumeUrl: '',
    coverNote: '',
  })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const filteredPositions = selectedDept === 'All'
    ? openPositions
    : openPositions.filter(p => p.department === selectedDept)

  const handleApplyClick = (roleTitle) => {
    setAppliedRole(roleTitle)
    setFormData(prev => ({ ...prev, position: roleTitle }))
    const target = document.getElementById('apply-form-section')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        experience: '3-5 years',
        position: '',
        resumeUrl: '',
        coverNote: '',
      })
    }, 6000)
  }

  return (
    <div className="careers-page">
      {/* Hero Section */}
      <section className="cap-hero section-pad">
        <div className="container">
          <div className="cap-hero-card">
            <div className="cap-hero-copy">
              <span className="eyebrow">Careers at Madecaan</span>
              <h1>Shape the <span>Future of Taste</span> &amp; Food Science</h1>
              <p>
                At Madecaan Food Ingredients, we bring together food technologists, flavorists, chefs, and engineers to transform how food tastes, looks, and performs. Join a team passionate about culinary innovation and technical excellence.
              </p>
              <div className="cap-hero-stats">
                <div className="cap-stat">
                  <strong>R&amp;D-First</strong>
                  <span>Innovation Culture</span>
                </div>
                <div className="cap-stat">
                  <strong>Continuous</strong>
                  <span>Skill Growth</span>
                </div>
                <div className="cap-stat">
                  <strong>Collaborative</strong>
                  <span>Work Environment</span>
                </div>
              </div>
            </div>
            <div className="cap-hero-visual">
              <img src={imgCareersHero} alt="Madecaan Food Science & R&D Team" className="cap-hero-img-main" />
              <div className="cap-visual-badge">
                <Icon name="spark" />
                <div>
                  <strong>Innovative Work Environment</strong>
                  <small>State-of-the-Art Labs &amp; Application Kitchens</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Join Us / Core Values */}
      <section className="section section-white">
        <div className="container">
          <div className="section-head text-center">
            <p className="eyebrow">Why Join Madecaan</p>
            <h2>Empowering <span>Curiosity &amp; Innovation</span></h2>
            <p className="section-desc">
              We empower our people with modern equipment, scientific freedom, and a collaborative environment where every idea helps redefine food industry benchmarks.
            </p>
          </div>

          <div className="culture-grid">
            <div className="culture-card">
              <div className="culture-icon"><Icon name="spark" /></div>
              <h3>Scientific Freedom</h3>
              <p>Work with state-of-the-art analytical tools, pilot plants, and application kitchens. Experiment, innovate, and bring novel formulations to market.</p>
            </div>
            <div className="culture-card">
              <div className="culture-icon"><Icon name="users" /></div>
              <h3>Collaborative Excellence</h3>
              <p>Partner side-by-side with experienced food technologists, executive chefs, and key industry leaders across dairy, meat, snacks, and beverage sectors.</p>
            </div>
            <div className="culture-card">
              <div className="culture-icon"><Icon name="award" /></div>
              <h3>Continuous Learning</h3>
              <p>Enjoy sponsorship for specialized food science certifications, participation in global food technology expos, and structured career advancement.</p>
            </div>
            <div className="culture-card">
              <div className="culture-icon"><Icon name="heart" /></div>
              <h3>Holistic Wellbeing</h3>
              <p>We prioritize work-life harmony with competitive compensation packages, health insurance coverage, wellness initiatives, and a supportive culture.</p>
            </div>
          </div>

          {/* Culture Banner Image */}
          <div className="careers-culture-banner">
            <img src={imgCareersCulture} alt="Madecaan Team Collaboration Space" />
            <div className="culture-banner-overlay">
              <p className="eyebrow" style={{ color: '#ffc24d' }}>Our Workspace</p>
              <h2>Where Passion Meets Purpose</h2>
              <p>Located in Arookutty, Kerala, our R&amp;D Innovation Center offers an inspiring workspace equipped with world-class trial kitchens and analytical facilities.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions Section */}
      <section id="openings" className="section section-tint">
        <div className="container">
          <div className="section-head text-center">
            <p className="eyebrow">Join Our Team</p>
            <h2>Current <span>Open Opportunities</span></h2>
            <p className="section-desc">
              Explore our open roles and find your opportunity to make a lasting impact in the food technology industry.
            </p>
          </div>

          {/* Department Filter Tabs */}
          <div className="dept-filter-bar">
            {['All', 'R&D & Science', 'Culinary Application', 'Operations & Quality', 'Technical Sales'].map((dept) => (
              <button
                key={dept}
                className={`filter-tab ${selectedDept === dept ? 'active' : ''}`}
                onClick={() => setSelectedDept(dept)}
              >
                {dept}
              </button>
            ))}
          </div>

          {/* Positions List */}
          <div className="positions-list">
            {filteredPositions.map((pos) => (
              <article key={pos.id} className="job-card">
                <div className="job-card-header">
                  <div>
                    <span className="job-badge">{pos.department}</span>
                    <h3>{pos.title}</h3>
                    <div className="job-meta">
                      <span><Icon name="mapPin" /> {pos.location}</span>
                      <span><Icon name="clock" /> {pos.type}</span>
                      <span><Icon name="briefcase" /> {pos.experience}</span>
                    </div>
                  </div>
                  <button className="button button-small" onClick={() => handleApplyClick(pos.title)}>
                    Apply Now <Icon name="arrow" />
                  </button>
                </div>

                <p className="job-summary">{pos.summary}</p>

                <div className="job-responsibilities">
                  <strong>Key Responsibilities:</strong>
                  <ul>
                    {pos.responsibilities.map((resp, idx) => (
                      <li key={idx}><Icon name="check" /> {resp}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form Section */}
      <section id="apply-form-section" className="section section-white">
        <div className="container">
          <div className="career-apply-card">
            <div className="apply-info">
              <span className="eyebrow" style={{ color: '#ffc24d' }}>Start Your Journey</span>
              <h2>Apply to <span>Madecaan</span></h2>
              <p>
                Don't see an exact match for your skills above? We are always on the lookout for exceptional talent. Fill out the application form or send your CV directly to our talent team.
              </p>
              <div className="contact-quick">
                <p><strong>HR Direct Email:</strong> careers@madecaan.com</p>
                <p><strong>Location:</strong> Arookutty, Cherthala, Alleppey, Kerala 688535</p>
              </div>
            </div>

            <div className="apply-form-wrap">
              {submitted ? (
                <div className="apply-success-msg">
                  <div className="success-icon"><Icon name="check" /></div>
                  <h3>Application Submitted Successfully!</h3>
                  <p>Thank you for expressing your interest in joining Madecaan. Our HR and technical hiring team will review your application and get back to you within 48 hours.</p>
                </div>
              ) : (
                <form className="career-form" onSubmit={handleSubmit}>
                  <h3>Application Form</h3>
                  {appliedRole && (
                    <div className="applying-for-tag">
                      <span>Applying for:</span> <strong>{appliedRole}</strong>
                    </div>
                  )}

                  <div className="form-grid-2col">
                    <label>Full Name *
                      <input
                        type="text"
                        placeholder="John Doe"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      />
                    </label>

                    <label>Email Address *
                      <input
                        type="email"
                        placeholder="john@example.com"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </label>
                  </div>

                  <div className="form-grid-2col">
                    <label>Phone Number *
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </label>

                    <label>Target Position *
                      <select
                        required
                        value={formData.position}
                        onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                      >
                        <option value="" disabled>Select a role...</option>
                        {openPositions.map(p => (
                          <option key={p.id} value={p.title}>{p.title}</option>
                        ))}
                        <option value="General Application">General Application (Other / Talent Pool)</option>
                      </select>
                    </label>
                  </div>

                  <div className="form-grid-2col">
                    <label>Years of Experience
                      <select
                        value={formData.experience}
                        onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                      >
                        <option value="0-2 years">0 - 2 years (Entry / Junior)</option>
                        <option value="3-5 years">3 - 5 years (Mid-Level)</option>
                        <option value="6-10 years">6 - 10 years (Senior)</option>
                        <option value="10+ years">10+ years (Lead / Executive)</option>
                      </select>
                    </label>

                    <label>LinkedIn / Portfolio / Resume URL
                      <input
                        type="url"
                        placeholder="https://linkedin.com/in/yourprofile"
                        value={formData.resumeUrl}
                        onChange={(e) => setFormData({ ...formData, resumeUrl: e.target.value })}
                      />
                    </label>
                  </div>

                  <label>Brief Cover Note / Pitch *
                    <textarea
                      rows="4"
                      placeholder="Tell us about your background, key food science/technical achievements, and why you want to join Madecaan..."
                      required
                      value={formData.coverNote}
                      onChange={(e) => setFormData({ ...formData, coverNote: e.target.value })}
                    />
                  </label>

                  <button className="button" type="submit">
                    Submit Application <Icon name="send" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
