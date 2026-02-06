import React from 'react'

export default function About() {
  return (
    <section className="about container" id="about" style={{ paddingTop: 20 }}>
      <div className="section-card">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: 24, alignItems: 'center' }}>
          <div>
            <h2>About A.S Constructions</h2>
            <p style={{ color: '#64748b', marginTop: 8 }}>A.S Constructions provides end-to-end residential building services — from concept design and approvals to construction and handover. We blend modern aesthetics with strong structural practice, transparent pricing and timely delivery.</p>

            <ul style={{ marginTop: 14, color: '#475569' }}>
              <li>Customized architectural & interior solutions</li>
              <li>Quality materials and certified engineers</li>
              <li>Transparent BOQ and milestone-based payments</li>
              <li>Dedicated project manager for every client</li>
            </ul>
          </div>

          <div>
            <div style={{ background: 'white', padding: 14, borderRadius: 12, boxShadow: '0 10px 30px rgba(16,24,40,0.06)' }}>
              <h3 style={{ marginTop: 0 }}>Our Approach</h3>
              <p style={{ color: '#64748b' }}>We start with a detailed requirement discussion, prepare clear designs, and execute with regular updates so you stay informed at every step.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
