import './SponsorsPage.css'

const marchSponsors = [
  {
    name: 'Indian Bank',
    description: 'Empowering innovation and excellence in technology.',
    logoImg: '/image copy 5.png'
  },
  {
    name: 'JNTUK',
    fullName: 'Jawaharlal Nehru Technological University Kakinada',
    description: 'University Partner',
    logoImg: '/2.jpg.jpeg'
  },
  {
    name: 'ISTS',
    fullName: 'International School of Technology and Sciences for Women',
    description: 'Promoting education and empowering women in the tech industry.',
    logoImg: '/image copy 7.png'
  },
  {
    name: 'Canara Bank',
    description: 'A dedicated partner in driving technical advancements and student success.',
    logoImg: '/image copy 6.png'
  },
  {
    name: 'Mr. KV Ramana',
    fullName: 'Deputy Executive Engineer, AP TRANSCO, Kakinada',
    description: 'Alumni Sponsor',
    logoImg: '/5.jpg.jpeg'
  },
  {
    name: 'Sri. Rama Koteswar Rao',
    fullName: 'ECOSAK, JNTU Hyderabad',
    description: 'Sponsor',
    logoImg: '/6.jpg.jpeg'
  },
  {
    name: 'Cyber TechTrix',
    description: 'Pioneering cyber solutions and supporting the next generation of engineers.',
    logoImg: '/Untitled design.jpg (2).jpeg'
  },
  {
    name: 'JNTUK EEE Alumni',
    description: 'Supporting the next generation of electrical engineers.',
    logoImg: '/8.jpg.jpeg'
  }
]

const decemberSponsors = [
  {
    name: 'JNTUK',
    fullName: 'Jawaharlal Nehru Technological University Kakinada',
    description: 'University Partner',
    logoImg: '/2.jpg.jpeg'
  },
  {
    name: 'Mr. KV Ramana',
    fullName: 'Deputy Executive Engineer, AP TRANSCO, Kakinada',
    description: 'Alumni Sponsor',
    logoImg: '/5.jpg.jpeg'
  },
  {
    name: 'JNTUK EEE Alumni',
    fullName: '1995–1999 Batch — Bhargavi Kodali',
    description: 'Supporting the next generation of electrical engineers.',
    logoImg: '/8.jpg.jpeg'
  },
  {
    name: 'ISTS',
    fullName: 'International School of Technology and Sciences for Women',
    description: 'Promoting education and empowering women in the tech industry.',
    logoImg: '/image copy 7.png'
  },
  {
    name: 'Punjab National Bank (PNB)',
    description: 'Sponsor',
    logoImg: '/pnb-logo.png'
  },
  {
    name: 'KIET Group of Institutions',
    description: 'Sponsor',
    logoImg: '/kiet-logo.png'
  },
  {
    name: 'Design Innovation Centre',
    fullName: 'JNTU Kakinada',
    description: 'Sponsor',
    logoImg: '/design-innovation-centre.png'
  },
  {
    name: 'Union Bank of India',
    description: 'Sponsor',
    logoImg: '/union-bank-logo.png'
  },
  {
    name: 'P. Jhon Raj Kumar',
    fullName: 'DUCT AC',
    description: 'Sponsor'
  },
  {
    name: 'Arun Kumar',
    fullName: 'Electrical Contractor',
    description: 'Sponsor'
  },
  {
    name: 'Pryinaka Mineral Projects',
    description: 'Sponsor'
  },
  {
    name: 'Satyanarayan Electricals',
    description: 'Sponsor'
  },
  {
    name: 'Swamy Electricals',
    fullName: 'Kakinada',
    description: 'Sponsor'
  },
  {
    name: 'Allibilli Uma Mahesh',
    fullName: 'Manager, Kotak Mahindra Bank',
    description: 'Sponsor'
  },
  {
    name: 'Exar Global Solutions Pvt. Ltd.',
    description: 'Technology and innovation partner.',
    logoImg: '/exar.png'
  }
]

export default function SponsorsPage() {
  return (
    <div className="sponsors-page">
      <div className="sponsors-header">
        <h1 className="page-title">
          All <span className="electric-text">Sponsors</span>
        </h1>
      </div>

      <h2 className="timeline-day-heading" style={{marginBottom:'1.5rem'}}>ENCURSO 2K26 — December Sponsors</h2>
      <div className="sponsors-grid">
        {decemberSponsors.map((s, i) => (
          <div className="sponsor-card" key={`december-${i}`} style={{ animationDelay: `${i * 0.15}s` }}>
            {s.logoImg && (
              <div className="sponsor-logo-container">
                <img src={s.logoImg} alt={s.name} className="sponsor-logo-img" />
              </div>
            )}
            <h3 className="sponsor-name">{s.name}</h3>
            {s.fullName && <div className="sponsor-fullname">{s.fullName}</div>}
            <p className="sponsor-desc">{s.description}</p>
          </div>
        ))}
      </div>

      <h2 className="timeline-day-heading" style={{margin:'3rem 0 1.5rem'}}>ENCURSO 2K26 — March Sponsors</h2>
      <div className="sponsors-grid">
        {marchSponsors.map((s, i) => (
          <div className="sponsor-card" key={`march-${i}`} style={{ animationDelay: `${i * 0.15}s` }}>
            {s.logoImg && (
              <div className="sponsor-logo-container">
                <img src={s.logoImg} alt={s.name} className="sponsor-logo-img" />
              </div>
            )}
            <h3 className="sponsor-name">{s.name}</h3>
            {s.fullName && <div className="sponsor-fullname">{s.fullName}</div>}
            <p className="sponsor-desc">{s.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
