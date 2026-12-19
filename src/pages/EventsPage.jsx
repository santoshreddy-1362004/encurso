import './EventsPage.css'
import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import Modal from '../components/Modal'

const events = [
  {
    name: 'Paper Presentation (in IEEE format)',
    icon: '📄',
    img: '/paper.png',
    desc: 'This event provides a platform for participants to present their research, ideas, and innovations in the field of Electrical and Electronics Engineering. It encourages knowledge sharing, critical thinking, and interaction with academicians and industry professionals. Basic registration is required for this technical event.',
    tag: 'Technical',
    category: 'Technical',
    prize: '₹1,000',
    entryFee: '₹199',
    team: '1-2 members',
    conductedBy: 'To be announced',
    timing: '22 December: 2:00 PM – 5:00 PM',
    evaluation: [
      'Content Quality – Depth of research, originality, and relevance to the domain',
      'Technical Knowledge – Understanding of the subject and clarity in explanation',
      'Presentation Skills – Communication, confidence, and delivery',
      'Innovation & Contribution – Novel ideas and practical significance',
      'Response to Questions – Ability to handle queries effectively',
    ],
    registerUrl: 'https://forms.gle/mkVwAEpoFh7bPLds8',
  },
  {
    name: 'Project Expo',
    icon: '🔧',
    img: '/projectexp.png',
    desc: 'Showcase your innovative projects built on the latest technologies. Present your ideas, demonstrate your creativity, gain recognition on a national-level platform, and connect with fellow participants, tech enthusiasts, and industry experts. Basic registration is required for this technical event.',
    tag: 'Technical',
    category: 'Technical',
    prize: '₹3,000 / team',
    entryFee: '₹999 / project',
    team: '3-4 members',
    conductedBy: 'To be announced',
    timing: '22 December: 2:00 PM – 5:00 PM',
    evaluation: [
      'Innovation & Creativity – Uniqueness of the project idea',
      'Technical Implementation – Functionality and working model',
      'Practical Application – Real-world relevance and problem-solving capability',
      'Presentation & Demonstration – Clarity in explaining the project',
      'Team Effort – Coordination and contribution of team members',
    ],
    registerUrl: 'https://forms.gle/TwaS1k8jHxB6JHmQ6',
  },
  {
    name: 'Esports',
    icon: '🎮',
    img: '/freefire.png',
    desc: 'Esports Battle Royale squad tournament for mobile players. Register your squad, follow the official rules, and compete for the total prize pool. No basic registration is required for this non-technical event.',
    tag: 'Non-Technical',
    category: 'Non-Technical',
    prize: '₹2,000 (1st ₹1,500 / 2nd ₹500)',
    entryFee: '₹200 / squad',
    team: 'Squad (4 players)',
    conductedBy: 'To be announced',
    timing: 'Schedule: 22 December, 5:30 PM onwards',
    rules: [
      'Game Mode: Battle Royale (BR). Format: Squad (4 Players).',
      'Hacks, cheats, scripts, or modified game files are strictly prohibited.',
      'Panel users and unauthorized third-party tools are not allowed.',
      'Emulators are not allowed; only mobile players can participate.',
      'Each squad must consist of 4 registered players with their registered IGN and UID.',
      'No unauthorized substitutions are allowed.',
      'All teams must join the room on time. Room ID and password must not be shared with unauthorized players.',
      'Players must maintain fair play and sportsmanship.',
      'Violation of tournament rules may result in immediate disqualification. The organizer’s decision is final.',
    ],
    registerUrl: 'https://forms.gle/VHojuRQKvYCKeDAY9',
  },
  {
    name: 'Photography Contest',
    icon: '📸',
    img: '/image%20copy%209.png',
    desc: 'Capture stunning moments and express creativity through photography. Let your photos tell a compelling story. No basic registration is required for this non-technical event.',
    tag: 'Non-Technical',
    category: 'Non-Technical',
    prize: '₹500',
    entryFee: '₹49',
    team: 'Individual',
    conductedBy: 'To be announced',
    timing: 'Schedule: To be announced',
    evaluation: [
      'Creativity – Uniqueness of the concept',
      'Composition – Framing, lighting, and focus',
      'Storytelling – Message conveyed through the image',
      'Technical Quality – Clarity and overall image quality',
    ],
    registerUrl: 'https://forms.gle/V3QFvYBfYTJtLDqT9',
  },
  {
    name: 'Watt-a-Quiz',
    icon: '❓',
    img: '/quiz.png',
    desc: 'A fun event designed to engage participants in an intellectually stimulating competition that tests their knowledge across various non-technical domains. No basic registration is required for this non-technical event.',
    tag: 'Non-Technical',
    category: 'Non-Technical',
    prize: '₹1,500 cash',
    entryFee: '₹500 / team',
    team: '3 members',
    conductedBy: 'To be announced',
    timing: '23 December: 12:00 PM – 1:00 PM',
    evaluation: [
      'Technical Knowledge – Depth and accuracy of engineering concepts',
      'Problem Solving – Ability to apply concepts to solve technical problems',
      'Speed – Quick and correct responses',
      'Team Coordination – Collaboration (if team-based)',
    ],
    registerUrl: 'https://forms.gle/uHp766f4eEKyw2cx7',
  },
  {
    name: 'Circuit Clash',
    icon: '⚡',
    img: '/circuit-clash.svg',
    desc: 'A technical event designed to test participants understanding of electrical principles and their ability to solve circuit-related problems. This event evaluates participants\' skills in analyzing and solving electrical circuits. Basic registration is required for this technical event.',
    timing: '23 December: 12:00 PM – 1:00 PM',
    tag: 'Technical',
    category: 'Technical',
    prize: '₹1,500',
    entryFee: '₹199 / team',
    team: '3 members',
    conductedBy: 'To be announced',
    registerUrl: 'https://forms.gle/bDNQqvtrjSQmKePA8',
  },
]

export default function EventsPage() {
  const [searchParams] = useSearchParams()
  const [modalEvent, setModalEvent] = useState(null)
  const [expandedEventName, setExpandedEventName] = useState(null)
  const [filter, setFilter] = useState('Technical')

  useEffect(() => {
    const cat = searchParams.get('category')
    if (cat === 'Technical' || cat === 'Non-Technical') {
      setFilter(cat)
    }
  }, [searchParams])

  const filteredEvents = events.filter(e => e.category === filter)
  return (
    <div className="events-page">
      <div className="events-page-header">
        <h1 className="page-title">
          <span className="electric-text">Electrifying</span> Events
        </h1>
        <div className="page-date-badge">📅 December 22 & 23, 2K26</div>
        <p className="page-subtitle">Compete. Innovate. Electrify. Join the spark of excellence at ENCURSO 2K26.</p>
      </div>

      <div className="events-filter">
        {['Technical', 'Non-Technical'].map(tag => (
          <button 
            className={`filter-tag ${filter === tag ? 'active' : ''}`} 
            key={tag}
            onClick={() => setFilter(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className={`events-page-grid${filteredEvents.length === 1 ? ' single-event' : ''}`}>
        {filteredEvents.map(event => (
          <div className={`ep-card${expandedEventName === event.name ? ' ep-card-expanded' : ''}`} key={event.name}>
            <div className="ep-card-img">
              <img src={event.img} alt={event.name} decoding="async" />
              <span className="ep-tag">{event.tag}</span>
            </div>
            <div className="ep-card-body">
              <h3 className="ep-name">{event.name}</h3>
              {event.category === 'Non-Technical' && (
                <div className="ep-no-basic-registration">🚨 BASIC REGISTRATION NOT REQUIRED</div>
              )}
              <p className="ep-desc">{event.desc}</p>
              <div className="ep-details">
                <div className="ep-detail"><span className="ep-label">Prize</span><span className="ep-value">{event.prize}</span></div>
                <div className="ep-detail"><span className="ep-label">Team</span><span className="ep-value">{event.team}</span></div>
                {event.timing && <div className="ep-detail"><span className="ep-label">Time</span><span className="ep-value">{event.timing}</span></div>}
                {event.entryFee && <div className="ep-detail"><span className="ep-label">Entry Fee</span><span className="ep-value">{event.entryFee}</span></div>}
                <div className="ep-detail ep-conducted-by"><span className="ep-label">Conducted by</span><span className="ep-value">{event.conductedBy}</span></div>
              </div>
              <div className="ep-btn-group">
                {event.registerUrl && (
                  <a
                    className="ep-register-btn"
                    href={event.registerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Register Now ⚡
                  </a>
                )}
                <button className="ep-explore-btn" onClick={() => setModalEvent(event)}>Explore →</button>
                <button className="ep-explore-btn" style={{marginLeft:'0.5rem'}} onClick={() => setExpandedEventName(expandedEventName === event.name ? null : event.name)}>
                  {expandedEventName === event.name ? 'Collapse' : 'Expand'}
                </button>
              </div>
              {expandedEventName === event.name && (
                <div className="ep-expanded-details" style={{marginTop:'1rem',background:'rgba(5, 18, 9, 0.98)',border:'1px solid rgba(211, 183, 91, 0.35)',padding:'1rem',borderRadius:'8px'}}>
                  <strong>Team:</strong> {event.team}<br/>
                  {event.timing && <><strong style={{color:'#e8cf72'}}>Time:</strong> {event.timing}<br/></>}
                  <strong style={{color:'#e8cf72'}}>Conducted by:</strong> {event.conductedBy}<br/>
                  {event.category === 'Non-Technical' && <div className="ep-no-basic-registration ep-no-basic-registration-inline">🚨 BASIC REGISTRATION NOT REQUIRED</div>}
                  <strong>Description:</strong> {event.desc}
                  {event.evaluation && (
                    <div style={{marginTop:'0.8rem'}}>
                      <strong style={{color:'#e8cf72'}}>📋 Evaluation Criteria:</strong>
                      <ul style={{marginTop:'0.4rem',paddingLeft:'1.2rem',color:'rgba(255,255,255,0.8)'}}>
                        {event.evaluation.map((c, j) => <li key={j} style={{marginBottom:'0.3rem'}}>{c}</li>)}
                      </ul>
                    </div>
                  )}
                  {event.rules && (
                    <div style={{marginTop:'0.8rem'}}>
                      <strong style={{color:'#e8cf72'}}>📜 Official Rules & Regulations:</strong>
                      <ul style={{marginTop:'0.4rem',paddingLeft:'1.2rem',color:'rgba(255,255,255,0.8)'}}>
                        {event.rules.map((rule, j) => <li key={j} style={{marginBottom:'0.3rem'}}>{rule}</li>)}
                      </ul>
                    </div>
                  )}
                  {event.registerUrl && <p style={{marginTop:'0.5rem'}}><a href={event.registerUrl} target="_blank" rel="noopener noreferrer" style={{color:'#e8cf72'}}>Register for this event</a></p>}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      <Modal open={modalEvent !== null} onClose={() => setModalEvent(null)}>
        {modalEvent !== null && (
          <div>
            <h2 style={{color:'#e8cf72'}}>{modalEvent.icon} {modalEvent.name}</h2>
            <img src={modalEvent.img} alt={modalEvent.name} style={{width:'100%',borderRadius:'8px',marginBottom:'1rem'}} />
            <p>{modalEvent.desc}</p>
            <strong>Team:</strong> {modalEvent.team}<br/>
            {modalEvent.timing && <><strong style={{color:'#e8cf72'}}>Time:</strong> {modalEvent.timing}<br/></>}
            <strong style={{color:'#e8cf72'}}>Conducted by:</strong> {modalEvent.conductedBy}<br/>
            {modalEvent.category === 'Non-Technical' && <div className="ep-no-basic-registration ep-no-basic-registration-inline">🚨 BASIC REGISTRATION NOT REQUIRED</div>}
            {modalEvent.entryFee && <><strong style={{color: '#39ff14'}}>Entry Fee:</strong> <span style={{color: '#39ff14'}}>{modalEvent.entryFee}</span><br/></>}
            {modalEvent.evaluation && (
              <div style={{marginTop:'1rem'}}>
                <strong style={{color:'#e8cf72'}}>📋 Evaluation Criteria:</strong>
                <ul style={{marginTop:'0.4rem',paddingLeft:'1.2rem',color:'rgba(255,255,255,0.85)'}}>
                  {modalEvent.evaluation.map((c, j) => <li key={j} style={{marginBottom:'0.3rem'}}>{c}</li>)}
                </ul>
              </div>
            )}
            {modalEvent.rules && (
              <div style={{marginTop:'1rem'}}>
                <strong style={{color:'#e8cf72'}}>📜 Official Rules & Regulations:</strong>
                <ul style={{marginTop:'0.4rem',paddingLeft:'1.2rem',color:'rgba(255,255,255,0.85)'}}>
                  {modalEvent.rules.map((rule, j) => <li key={j} style={{marginBottom:'0.3rem'}}>{rule}</li>)}
                </ul>
              </div>
            )}
            {modalEvent.registerUrl && <a href={modalEvent.registerUrl} target="_blank" rel="noopener noreferrer" style={{color:'#e8cf72',fontWeight:'bold',marginTop:'1rem',display:'inline-block'}}>Register Now ⚡</a>}
          </div>
        )}
      </Modal>
    </div>
  )
}
