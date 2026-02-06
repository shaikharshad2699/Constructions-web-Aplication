import React from 'react'

export default function Header({ onOpenOwner }) {
  return (
    <header className="site-header">
      <div className="container inner">
        <div className="brand"><span style={{ color: '#f97316' }}>A.S</span> Constructions</div>
        <nav className="nav">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#how-it-works">How it works</a>
          <a href="#" onClick={(e) => { e.preventDefault(); onOpenOwner && onOpenOwner() }}>Owner</a>
          <a href="#contact" className="cta">Get a quote</a>
        </nav>
      </div>
    </header>
  )
}
