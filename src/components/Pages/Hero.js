import React from 'react'
import '../../styles/Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Your <span className="hero-highlight">AI-powered</span> creative assistant
          </h1>
          <p className="hero-subtitle">
            The all-in-one platform for modern content creators. Write compelling articles, 
            craft perfect blog titles, edit images professionally, and get expert resume reviews.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary">Get started free</button>
            <button className="btn btn-secondary" onClick={()=>{
              document.getElementById('tools-section')?.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
              });
            }}>Explore features</button>
          </div>
          <div className="hero-social-proof">
            <div className="avatar-group">
              <div className="avatar"></div>
              <div className="avatar"></div>
              <div className="avatar"></div>
              <div className="avatar"></div>
            </div>
            <span className="social-text">Early access - Be among the first creators</span>
          </div>
        </div>
      </div>
    </section>
  )
}
