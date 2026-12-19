import './RegistrationPage.css'
import { Link } from 'react-router-dom'

export default function RegistrationPage() {
  return (
    <div className="registration-page">
      <div className="registration-header">
        <h1 className="page-title">
          Registration <span className="electric-text">Process</span>
        </h1>
        <p className="page-subtitle">
          Follow the steps below to secure your spot at ENCURSO 2K26.
        </p>
      </div>

      <div className="registration-steps-container">
        
        <div className="reg-step">
          <div className="reg-step-header">
            <h2 className="reg-step-title">
              <span className="reg-step-number">1</span>
              Basic Registration
            </h2>
          </div>

          <div className="reg-special-note">
            <span className="reg-note-icon">🚨</span>
            <span>Special Note: For Non-Technical Events, Basic Registration is NOT REQUIRED.</span>
          </div>

          <p className="reg-step-text">
            Complete your preferred package registration. This provides the ENCURSO ID required for workshop and event registrations.
          </p>
          <ul className="reg-options-list">
            <li className="reg-option-item">✅ Basic — ₹99 for 2 days</li>
            <li className="reg-option-item">✅ Basic + Food — ₹99 + ₹450 = ₹549 for 2 days</li>
            <li className="reg-option-item">✅ Basic + Food + Accommodation — ₹99 + ₹550 = ₹649 for 2 days</li>
          </ul>

          <div className="reg-links">
            <a
              href="https://forms.gle/gGFQdDsYj5VfNgCXA"
              target="_blank"
              rel="noopener noreferrer"
              className="main-reg-btn"
            >
              Register Now ⚡
            </a>
          </div>

          <div className="reg-info-box">
            <p>
              💡 Upon successful registration, a unique <strong className="reg-highlight">ENCURSO ID</strong> will be generated and shared with each participant.
            </p>
          </div>
        </div>

        <div className="reg-step">
          <h2 className="reg-step-title">
            <span className="reg-step-number">2</span>
            Event &amp; Workshop Registration
          </h2>
          <p className="reg-step-text">
            Using the provided ENCURSO ID, participants can then register for their desired workshops and events of interest. Workshop and event registration amounts are separate and are shown with their respective registrations.
          </p>
          <div className="reg-links reg-category-links">
            <Link to="/workshops" className="main-reg-btn">Register for Workshops ⚡</Link>
            <Link to="/events" className="main-reg-btn">Register for Events ⚡</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
