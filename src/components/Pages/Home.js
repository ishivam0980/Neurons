import React from 'react'
import Navbar from '../Layout/Navbar'
import Hero from './Hero'
import '../../styles/Home.css'

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <div className="tools" id="tools-section">
        <h2>AI-Powered Solutions</h2>
        <div className="tool-card">
          <div className="tool-item">
            <div className="tool-icon" data-icon="📝"></div>
            <h3>Smart Article Generator</h3>
            <p>Create engaging, SEO-optimized articles instantly with advanced AI technology.</p>
            <span className="tool-status">Live</span>
          </div>
          
          <div className="tool-item">
            <div className="tool-icon" data-icon="💎"></div>
            <h3>Title Craft Engine</h3>
            <p>Generate compelling headlines that boost clicks and engagement rates.</p>
            <span className="tool-status">Live</span>
          </div>
          
          <div className="tool-item">
            <div className="tool-icon" data-icon="🎨"></div>
            <h3>Visual AI Studio</h3>
            <p>Transform text prompts into stunning, professional-grade images.</p>
            <span className="tool-status">Live</span>
          </div>
          
          <div className="tool-item">
            <div className="tool-icon" data-icon="⚡"></div>
            <h3>Resume Optimizer</h3>
            <p>Get AI-powered feedback to land your dream job with enhanced resumes.</p>
            <span className="tool-status">Live</span>
          </div>
          
          <div className="tool-item">
            <div className="tool-icon" data-icon="🔥"></div>
            <h3>Background Eraser</h3>
            <p>Remove backgrounds instantly with precision AI technology.</p>
            <span className="tool-status">Live</span>
          </div>
          
          <div className="tool-item">
            <div className="tool-icon" data-icon="🎙️"></div>
            <h3>Voice Synthesis Pro</h3>
            <p>Convert text to natural-sounding speech with premium voice models.</p>
            <span className="tool-status">Live</span>
          </div>
          
          <div className="tool-item">
            <div className="tool-icon" data-icon="✨"></div>
            <h3>Object Remover Pro</h3>
            <p>Seamlessly eliminate unwanted objects from your photos.</p>
            <span className="tool-status">Live</span>
          </div>
          
          <div className="tool-item">
            <div className="tool-icon" data-icon="🚀"></div>
            <h3>Content Enhancer</h3>
            <p>Boost your content quality with AI-powered writing assistance.</p>
            <span className="tool-status">Coming Soon</span>
          </div>
        </div>
      </div>
      
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <img src="/assets/logo.png" alt="Neurons" className="footer-logo" />
            <h3>Neurons</h3>
          </div>
          
          <div className="footer-content">
            <p>&copy; 2025 Neurons. All rights reserved.</p>
            <div className="footer-social">
              <a href="www.linkedin.com/in/shivam-srivastava-817b33331" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <img src="/assets/linkedin.png" alt="LinkedIn" className="social-logo" />
              </a>
              <a href="https://github.com/ishivam0980" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <img src="/assets/github.png" alt="GitHub" className="social-logo" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
