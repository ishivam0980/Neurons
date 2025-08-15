import React from 'react'
import '../../styles/Navbar.css'

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <img src="/assets/logo.png" alt="Neurons Logo" className="brand-logo" />
          <h2 className="brand-name">Neurons</h2>
        </div>
      </div>
    </nav>
  )
}