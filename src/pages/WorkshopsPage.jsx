import './WorkshopsPage.css'
import { useState } from 'react'
import Modal from '../components/Modal'

const workshops = [
  {
    title: 'VR ElectroXperience',
    subtitle: 'Virtual & Augmented Reality for Electrical Engineering',
    img: '/vr workshop.png',
    instructor: 'Exar Global Solutions Pvt. Ltd., ARcharya',
    duration: '2 Days — 22 & 23 December',
    venue: 'EEE Dept, UCEK, JNTUK Kakinada',
    desc: 'Step into the future of Electrical Engineering with Virtual & Augmented Reality! Powered by the ARcharya platform, this hands-on workshop lets you explore 3D virtual laboratories, perform interactive electrical experiments in a risk-free environment, and experience the ELI methodology firsthand—bridging classroom theory with real-world lab mastery.',
    topics: ['3D Virtual Laboratories', 'Interactive Electrical Experiments', 'ARcharya Platform', 'ELI Methodology'],
    pricing: '1 student: Basic + ₹479 | 2 students: 2 Basics + ₹799 | 3 students: 3 Basics + ₹959',
    originalPricing: '1 student: Basic + ₹599 | 2 students: 2 Basics + ₹999 | 3 students: 3 Basics + ₹1199',
    perks: 'Hands-on exposure to virtual and augmented reality laboratories',
    registerUrl: 'https://forms.gle/42v8xrrAVESbKc2B9',
  },
  {
    title: 'Digital Controller for Power Electronic Converters',
    subtitle: 'One-day workshop on digital control for power electronics',
    img: '/digital.png',
    instructor: 'Dr. K. Ravindra & Sri N. Sagar Teja, Dept. of EEE, UCEK, JNTUK',
    duration: '1 Day — 22 December',
    venue: 'EEE Dept, UCEK, JNTUK Kakinada',
    desc: 'Explore the world of digital power electronics through this hands-on workshop! Gain practical insights into digital control techniques, microcontroller and DSP-based implementation, PWM generation, and real-time converter control, bridging theoretical concepts with modern industrial applications.',
    topics: ['Digital Control Techniques', 'Microcontroller & DSP Implementation', 'PWM Generation', 'Real-time Converter Control'],
    pricing: '1 student: Basic + ₹299 | 2 students: 2 Basics + ₹499 | 3 students: 3 Basics + ₹599',
    originalPricing: '1 student: Basic + ₹399 | 2 students: 2 Basics + ₹699 | 3 students: 3 Basics + ₹799',
    discountLabel: 'UPDATED PRICE',
    registrationClosed: true,
    perks: 'Hands-on digital control and converter implementation',
    registerUrl: 'https://forms.gle/sAGzBZb8Wx75h9D96',
  },
  {
    title: 'ElectroQuantum Technology',
    subtitle: 'One-day workshop on quantum engineering',
    img: '/quantam.png',
    instructor: 'Amaravati Quantum Valley, Andhra Pradesh',
    duration: '1 Day — 23 December',
    venue: 'EEE Dept, UCEK, JNTUK Kakinada',
    desc: 'Explore the next frontier of Electrical Engineering and Quantum Science! Dive into the fundamentals of quantum computing, quantum sensing, and next-gen quantum hardware in this interactive workshop. Gain insights into India’s National Quantum Mission ecosystem and discover how quantum technologies are revolutionizing computing, secure communication, and modern engineering systems.',
    topics: ['Quantum Computing', 'Quantum Sensing', 'Next-gen Quantum Hardware', 'National Quantum Mission'],
    pricing: '1 student: Basic + ₹399 | 2 students: 2 Basics + ₹699 | 3 students: 3 Basics + ₹799',
    perks: 'Interactive insights into quantum technology and India’s quantum ecosystem',
    registerUrl: 'https://forms.gle/hRGe8p7YLcReQax59',
  },
  {
    title: 'Hands-on "Li-ion Battery Packs and EVs"',
    subtitle: 'Explore the future of sustainable mobility',
    img: '/liion.png',
    instructor: 'SHAKTRON ACADEMY OF INNOVATION & TECHNOLOGY',
    duration: '2 Days — 22 & 23 December',
    venue: 'EEE Dept, UCEK, JNTUK Kakinada',
    desc: 'Explore the future of sustainable mobility through this hands-on workshop on Electric Vehicle Technology. Learn the basics of EV design, battery systems, motors, and charging infrastructure through live demonstrations and practical sessions. Gain real-world insights into energy management and smart transportation while building essential skills for the growing EV industry.',
    topics: ['EV Design', 'Battery Systems', 'Motor Systems', 'Charging Infrastructure'],
    pricing: '1 student: Basic + ₹479 | 2 students: 2 Basics + ₹799 | 3 students: 3 Basics + ₹959',
    originalPricing: '1 student: Basic + ₹599 | 2 students: 2 Basics + ₹999 | 3 students: 3 Basics + ₹1199',
    perks: 'Live demonstrations and practical EV technology sessions',
    registerUrl: 'https://forms.gle/t7bsDrVBypomkMFS9',
  },
]

export default function WorkshopsPage() {
  const [modalIndex, setModalIndex] = useState(null)
  const [expandedTitle, setExpandedTitle] = useState(null)
  return (
    <div className="workshops-page">
      <div className="workshops-header">
        <h1 className="page-title">
          <span className="electric-text">Hands-on</span> Workshops
        </h1>
        <p className="page-subtitle">
          Learn from industry experts. Build real-world projects. Upskill with cutting-edge electrical engineering workshops.
        </p>
      </div>

      <div className="workshops-grid">
        {workshops.map((w, i) => (
          <div className={`ws-card${expandedTitle === w.title ? ' ws-card-expanded' : ''}`} key={w.title}>
            <div className="ws-card-img">
              <img src={w.img} alt={w.title} decoding="async" />
            </div>
            <div className="ws-card-body">
              <h3 className="ws-title">{w.title}</h3>
              <p style={{ color: '#e8cf72', marginBottom: '0.8rem', fontSize: '0.9rem', fontStyle: 'italic' }}>{w.subtitle}</p>
              {w.registrationClosed && <div className="ws-closed-notice">Slots are full — not accepting registrations</div>}
              <p className="ws-desc" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{w.desc}</p>
              <div className="ws-meta">
                <span className="ws-instructor" style={{ flexBasis: '100%', maxWidth: '100%', whiteSpace: 'normal', overflow: 'visible', lineHeight: '1.35' }}><strong>Conducted by:</strong><br />{w.instructor}</span>
                <span className="ws-duration">⏱️ {w.duration}</span>
              </div>
              <div style={{ margin: '1rem 0', padding: '0.8rem', background: 'rgba(179, 145, 46, 0.1)', border: '1px solid rgba(211, 183, 91, 0.35)', borderRadius: '8px', color: '#fff', fontSize: '0.9rem', textAlign: 'center' }}>
                💰 <strong style={{ color: '#e8cf72' }}>Pricing:</strong><br/>
                {w.originalPricing && (
                  <div style={{ margin: '0.35rem 0', color: 'rgba(255,255,255,0.55)' }}>
                    <strong>Original:</strong>{' '}<del>{w.originalPricing}</del>
                  </div>
                )}
                {w.originalPricing && <div style={{ color: '#39ff14', fontWeight: '800', marginBottom: '0.25rem' }}>{w.discountLabel || '20% DISCOUNTED PRICE'}</div>}
                {w.pricing}
              </div>
              <div className="ws-btn-group">
                {w.registerUrl && !w.registrationClosed && (
                  <a
                    className="ws-enroll-btn"
                    href={w.registerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Register Now ⚡
                  </a>
                )}
                <button className="ws-explore-btn" onClick={() => setModalIndex(i)}>Explore →</button>
                <button className="ws-explore-btn" style={{marginLeft:'0.5rem'}} onClick={() => setExpandedTitle(expandedTitle === w.title ? null : w.title)}>
                  {expandedTitle === w.title ? 'Collapse' : 'Expand'}
                </button>
              </div>
              {expandedTitle === w.title && (
                <div className="ws-expanded-details" style={{marginTop:'1rem',background:'rgba(5, 18, 9, 0.98)',border:'1px solid rgba(211, 183, 91, 0.35)',padding:'1rem',borderRadius:'8px', fontSize: '0.9rem'}}>
                  <p style={{marginBottom: '0.5rem'}}>{w.desc}</p>
                  <strong>Topics Covered:</strong>
                  <ul style={{marginBottom: '0.5rem'}}>
                    {w.topics.map((t, j) => <li key={j}>{t}</li>)}
                  </ul>
                  <p style={{marginBottom: '0.5rem'}}>📍 <strong>Venue:</strong> {w.venue}</p>
                  <p style={{marginBottom: '0.5rem'}}>🎁 <strong>Perks:</strong> {w.perks}</p>
                  {w.note && <p style={{color: '#ff3333', marginBottom: '0.5rem'}}>⚠️ <strong>Note:</strong> {w.note}</p>}
                  {w.registerUrl && !w.registrationClosed && <p style={{marginTop:'1rem'}}><a href={w.registerUrl} target="_blank" rel="noopener noreferrer" style={{color:'#e8cf72', fontWeight: 'bold'}}>Register for this workshop ⚡</a></p>}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      <Modal open={modalIndex !== null} onClose={() => setModalIndex(null)}>
        {modalIndex !== null && (
          <div>
            <h2 style={{color:'#e8cf72'}}>{workshops[modalIndex].title}</h2>
            <p style={{ color: '#fff', marginBottom: '1rem', fontStyle: 'italic' }}>{workshops[modalIndex].subtitle}</p>
            {workshops[modalIndex].registrationClosed && <div className="ws-closed-notice">Slots are full — not accepting registrations</div>}
            <img src={workshops[modalIndex].img} alt={workshops[modalIndex].title} style={{width:'100%',borderRadius:'8px',marginBottom:'1rem'}} />
            <div style={{ margin: '1rem 0', padding: '1rem', background: 'rgba(5, 18, 9, 0.98)', border: '1px solid rgba(211, 183, 91, 0.45)', borderRadius: '8px', color: '#fff', textAlign: 'center' }}>
              <strong style={{ color: '#e8cf72', fontSize: '1.2rem' }}>💰 Workshop Pricing</strong><br/><br/>
              {workshops[modalIndex].originalPricing && (
                <div style={{ marginBottom: '0.6rem', color: 'rgba(255,255,255,0.55)' }}>
                  <strong>Original:</strong><br/><del>{workshops[modalIndex].originalPricing}</del>
                </div>
              )}
              {workshops[modalIndex].originalPricing && <div style={{ color: '#39ff14', fontWeight: '900', marginBottom: '0.45rem' }}>{workshops[modalIndex].discountLabel || '20% DISCOUNTED PRICE'}</div>}
              <span style={{ fontSize: '1.1rem' }}>{workshops[modalIndex].pricing.split(' | ').map((p, idx) => <span key={idx} style={{display: 'block', margin: '0.3rem 0'}}>{p}</span>)}</span>
            </div>
            <p style={{lineHeight: '1.6', marginBottom: '1rem'}}>{workshops[modalIndex].desc}</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <strong>Instructor:</strong> <br/>{workshops[modalIndex].instructor}<br/><br/>
                <strong>Duration:</strong> <br/>{workshops[modalIndex].duration}
              </div>
              <div>
                <strong>Venue:</strong> <br/>{workshops[modalIndex].venue}
              </div>
            </div>
            <strong>Topics:</strong>
            <ul style={{marginBottom: '1rem'}}>
              {workshops[modalIndex].topics.map((t, j) => <li key={j}>{t}</li>)}
            </ul>
            <div style={{ background: 'rgba(57, 255, 20, 0.1)', border: '1px solid #39ff14', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
              🎁 <strong>Perks:</strong> {workshops[modalIndex].perks}
            </div>
            {workshops[modalIndex].note && (
              <div style={{ background: 'rgba(255, 51, 51, 0.1)', border: '1px solid #ff3333', padding: '1rem', borderRadius: '8px', marginBottom: '1rem', color: '#ffaaaa' }}>
                ⚠️ <strong>Note:</strong> {workshops[modalIndex].note}
              </div>
            )}
            {workshops[modalIndex].registerUrl && !workshops[modalIndex].registrationClosed && (
              <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                <a href={workshops[modalIndex].registerUrl} target="_blank" rel="noopener noreferrer" style={{color:'#10150b', background: '#e8cf72', padding: '1rem 2rem', borderRadius: '50px', fontWeight:'bold', textDecoration: 'none', display: 'inline-block', textTransform: 'uppercase', letterSpacing: '1px'}}>Register Now ⚡</a>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  )
}
