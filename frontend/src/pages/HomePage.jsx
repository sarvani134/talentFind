import React from 'react'
import { Link } from 'react-router-dom'
import './HomePage.css'
import homePageImage from '../images/homePageImage.png'

const HomePage = () => (
  <main className="home-page">
    <header className="home-header">
      <Link className="home-brand" to="/home" aria-label="talentFind home">
        <span className="home-brand-mark" aria-hidden="true">&lt;/&gt;</span>
        <span className="home-brand-copy">
          <strong>talentFind</strong>
          <small>Code Together</small>
        </span>
      </Link>
      <Link className="home-header-cta" to="/problems">Get Started <span aria-hidden="true">→</span></Link>
    </header>

    <section className="home-hero">
      <div className="home-copy">
       
        <h1><span>Code Together,</span><br />Learn Together</h1>
        <p className="home-description">
          The ultimate platform for collaborative coding interviews and pair programming. Connect face-to-face, code in real-time, and ace your technical interviews.
        </p>
        <ul className="home-features" aria-label="Platform features">
          <li><span aria-hidden="true">✓</span> Live Video Chat</li>
          <li><span aria-hidden="true">✓</span> Code Editor</li>
          <li><span aria-hidden="true">✓</span> Multi-Language</li>
        </ul>
        <div className="home-actions">
          <Link className="home-primary-action" to="/problems">Start Coding Now <span aria-hidden="true">→</span></Link>
          <a className="home-secondary-action" href="#home-visual"><span className="home-play-icon" aria-hidden="true">▶</span> Watch Demo</a>
        </div>
      </div>
      <div className="home-visual" id="home-visual">
        <img src={homePageImage} alt="Developer coding at a computer with Java and Python" />
      </div>
    </section>
  </main>
)

export default HomePage
