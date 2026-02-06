import React from 'react'

export default function Owner({visible, onClose}){
  if(!visible) return null

  return (
    <div className="owner-overlay" onClick={onClose}>
      <div className="owner-modal" onClick={e=>e.stopPropagation()}>
        <button className="owner-close" onClick={onClose}>✕</button>

        <div className="owner-grid">
          <div className="owner-photo">
            <img src="/images/image.6.webp" alt="Owner" />
            <div className="owner-3d">3D • BIM</div>
          </div>

          <div className="owner-info">
            <h2>A.S — Owner & Civil Engineer</h2>
            <p style={{color:'#64748b'}}>Civil Engineer with 10 years of experience delivering 50+ residential projects across Maharashtra. Expertise in structural design, project management and on-site execution.</p>

            <div style={{display:'flex',gap:12,marginTop:12}}>
              <div><strong>Experience</strong><div>10 years</div></div>
              <div><strong>Projects</strong><div>50+</div></div>
            </div>

            <div style={{marginTop:14}}>
              <h4 style={{margin:'8px 0 6px'}}>Contact</h4>
              <div>Email: <a href="mailto:as.constructions@example.com">as.constructions@example.com</a></div>
              <div>WhatsApp: <a href="tel:+919876543210">+91 98765 43210</a></div>
            </div>

            <div style={{marginTop:14}}>
              <h4 style={{margin:'8px 0 6px'}}>Personal</h4>
              <div>Based in Pune • Registered civil engineer • Strong focus on durable, efficient designs</div>
            </div>

            <div style={{marginTop:16}}>
              <a className="btn primary" href="#contact" onClick={onClose}>Request a callback</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
