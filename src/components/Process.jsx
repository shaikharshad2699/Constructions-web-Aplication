import React from 'react'

const steps = [
  { id: 1, title: 'Meet our experts', text: 'Requirement discussion, budget planning, site visit aur basic concept design.', img: '/images/image3.jpg' },
  { id: 2, title: 'Design & approvals', text: '2D plans, 3D elevation, structural drawings aur approval support.', img: '/images/image5.jpg' },
  { id: 3, title: 'Construction & updates', text: 'Material selection, site execution aur regular progress updates.', img: '/images/image7.jpg' },
  { id: 4, title: 'Handover & support', text: 'Final finishing, quality checks aur post-handover support.', img: '/images/image9.jpg' }
]

export default function Process() {
  return (
    <section className="process" id="how-it-works">
      <div className="section-card">
        <h2 style={{ marginTop: 12 }}>How your home gets built</h2>
        <p className="section-intro" style={{ marginTop: 6, color: '#64748b' }}>A.S Constructions ka process clear hai – har stage par aapko full visibility milti hai.</p>

        <div className="process-grid" style={{ marginTop: 16 }}>
          {steps.map(s => (
            <div className="card" key={s.id}>
              <div className="step">{s.id}</div>
              <img src={s.img} alt={s.title} />
              <h3>{s.title}</h3>
              <p style={{ color: '#475569' }}>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
