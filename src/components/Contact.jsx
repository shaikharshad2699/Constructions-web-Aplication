import React, { useState } from 'react'

export default function Contact() {
  const [status, setStatus] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const form = e.target
    const fullName = form.fullName.value.trim()
    const phone = form.phone.value.trim()

    if (!fullName || !phone) {
      setStatus('Please fill Name and Phone.')
      return
    }

    setStatus('Thank you! Our team will contact you soon.')
    form.reset()
    setTimeout(() => setStatus(''), 4000)
  }

  return (
    <section className="contact container" id="contact" style={{ paddingTop: 20 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: 24, alignItems: 'start' }}>
        <div>
          <h2>Start your home journey</h2>
          <p style={{ color: '#64748b' }}>Fill the form and our expert will contact you shortly.</p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label style={{ display: 'block', marginTop: 8 }}>
            Full Name*
            <input name="fullName" type="text" required />
          </label>

          <label style={{ display: 'block', marginTop: 8 }}>
            Phone*
            <input name="phone" type="text" required />
          </label>

          <label style={{ display: 'block', marginTop: 8 }}>
            Email
            <input name="email" type="email" />
          </label>

          <label style={{ display: 'block', marginTop: 8 }}>
            City
            <input name="city" type="text" />
          </label>

          <label style={{ display: 'block', marginTop: 8 }}>
            Message
            <textarea name="message" rows={3}></textarea>
          </label>

          <p style={{ color: status.includes('Thank') ? 'green' : 'red', minHeight: 18 }}>{status}</p>

          <button className="btn primary" type="submit">Request a call back</button>
        </form>
      </div>
    </section>
  )
}
