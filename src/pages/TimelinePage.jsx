import './TimelinePage.css'

const timelineDays = [
  {
    date: '22 December 2026',
    label: 'Day 1',
    events: [
      { time: '9:00 – 10:30', event: 'Inauguration' },
      { time: '10:30 – 1:00', event: 'EV / VR / DCPE Workshop' },
      { time: '1:00 – 2:00', event: 'Lunch' },
      { time: '2:00 – 4:00', event: 'EV / VR / DCPE Workshop' },
      { time: '2:00 – 5:00', event: 'Project Expo' },
      { time: '5:30 – 10:00', event: 'Culturals' },
      { time: '7:00 – 8:00', event: 'Dinner' },
    ],
  },
  {
    date: '23 December 2026',
    label: 'Day 2',
    events: [
      { time: '8:00 – 9:00', event: 'Tiffin' },
      { time: '9:00 – 12:00', event: 'EV / VR / Quantum Workshop' },
      { time: '10:00 – 12:00', event: 'Paper Presentation' },
      { time: '12:00 – 1:00', event: 'Watt-a-Quiz / Circuit Clash' },
      { time: '1:00 – 2:00', event: 'Lunch' },
      { time: '2:00 – 4:00', event: 'EV / VR / Quantum Workshop' },
      { time: '2:00 – 5:00', event: 'Project Expo' },
      { time: '2:00 – 3:00', event: 'Poster Presentation' },
      { time: '4:00 – 5:30', event: 'Valedictory Ceremony' },
    ],
  },
]

export default function TimelinePage() {
  return (
    <div className="timeline-page">
      <div className="timeline-header">
        <h1 className="page-title">
          <span className="electric-text">Event</span> Timeline
        </h1>
        <div className="page-date-badge">📅 December 22 & 23, 2K26</div>
        <p className="page-subtitle">Plan your two days at ENCURSO 2K26.</p>
      </div>

      {timelineDays.map(day => (
        <section className="timeline-day" key={day.label} aria-labelledby={`timeline-${day.label}`}>
          <h2 className="timeline-day-heading" id={`timeline-${day.label}`}>
            <span>{day.label}</span>
            <span>{day.date}</span>
          </h2>
          <div className="timeline-container">
            <div className="timeline-line"></div>
            {day.events.map((item, i) => (
              <div className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`} key={`${item.time}-${item.event}`} style={{ animationDelay: `${i * 0.08}s` }}>
                <div className="timeline-dot"></div>
                <div className="timeline-card">
                  <time className="tl-time">{item.time}</time>
                  <h3 className="tl-event">{item.event}</h3>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
