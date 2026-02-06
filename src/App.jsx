import React, { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Process from './components/Process'
import Projects from './components/Projects'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

import Owner from './components/Owner'

export default function App() {
  const [ownerOpen, setOwnerOpen] = useState(false)

  return (
    <div className="app">
      <Header onOpenOwner={() => setOwnerOpen(true)} />
      <main>
        <Hero />
        <About />
        <section className="container">
          <Process />
        </section>
        <section className="container">
          <Projects />
        </section>
        <Contact />
      </main>
      <Footer />
      <Owner visible={ownerOpen} onClose={() => setOwnerOpen(false)} />
    </div>
  )
}
