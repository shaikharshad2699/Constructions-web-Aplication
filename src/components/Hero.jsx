import React from 'react'

export default function Hero() {
  return (
    <section className="hero container" id="hero">
      <div className="hero-grid">
        <div>
          <h1>You Dream. <span style={{ color: '#f97316' }}>We Build.</span></h1>
          <p>A.S Constructions ke saath apne sapno ka ghar banaye – planning, design aur construction.</p>

          <div className="hero-cta">
            <a href="#contact" className="btn primary">Start your home journey</a>
            <a href="#projects" className="btn ghost">View our projects</a>
          </div>

          <div style={{ display: 'flex', gap: 18, marginTop: 20 }}>
            <div style={{ fontWeight: 700 }}>50+<div style={{ fontSize: 12, color: '#64748b' }}>Homes Delivered</div></div>
            <div style={{ fontWeight: 700 }}>25+<div style={{ fontSize: 12, color: '#64748b' }}>Under Construction</div></div>
            <div style={{ fontWeight: 700 }}>10+<div style={{ fontSize: 12, color: '#64748b' }}>Years Experience</div></div>
          </div>
        </div>

        <div className="hero-figure">
          <img src="/images/image8.jpg" alt="Hero" />
        </div>
      </div>
    </section>
  )
}
