import './About.css'

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-shell">
        <div className="about-heading">
          <span className="about-eyebrow">National-Level Technical Symposium</span>
          <h2 className="section-title">
            About <span className="highlight">ENCURSO</span>
          </h2>
          <p className="about-lead">
            A platform where electrical engineering, innovation, and real-world
            technology come together.
          </p>
        </div>

        <div className="about-content">
          <div className="about-copy">
            <p>
              ENCURSO 2K26, organized by the Department of Electrical Engineering,
              brings students, academicians, and industry professionals together
              to showcase innovation and technical expertise.
            </p>
            <p>
              Through hands-on workshops, project expos, and expert sessions,
              participants gain practical experience, industry exposure, and the
              confidence to turn ideas into real-world solutions.
            </p>
          </div>

          <div className="about-highlights">
            <div className="about-highlight">
              <span className="about-highlight-number">01</span>
              <div>
                <h3>Learn by Doing</h3>
                <p>Hands-on workshops built around practical engineering skills.</p>
              </div>
            </div>
            <div className="about-highlight">
              <span className="about-highlight-number">02</span>
              <div>
                <h3>Build & Compete</h3>
                <p>Technical events that challenge creativity and problem-solving.</p>
              </div>
            </div>
            <div className="about-highlight">
              <span className="about-highlight-number">03</span>
              <div>
                <h3>Connect & Grow</h3>
                <p>Meet peers, mentors, and industry experts in one focused forum.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="voltage-divider">
        <svg viewBox="0 0 1200 60" preserveAspectRatio="none">
          <polyline className="voltage-line" points="0,30 100,30 120,10 140,50 160,10 180,50 200,30 1200,30" />
        </svg>
      </div>
    </section>
  )
}
