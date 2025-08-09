import { useState, useEffect } from 'react'
import './Hero.css'

const Hero = () => {
  const [currentText, setCurrentText] = useState(0)
  const texts = [
    "Modern React Development",
    "Fast & Responsive Design", 
    "Built with Vite"
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % texts.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [texts.length])

  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to <span className="gradient-text">React</span>
          </h1>
          <p className="hero-subtitle">
            {texts[currentText]}
          </p>
          <p className="hero-description">
            A modern React application built with Vite for fast development and optimal performance. 
            Featuring responsive design, dark mode, and beautiful animations.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary">Get Started</button>
            <button className="btn btn-secondary">Learn More</button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-card">
            <div className="card-header">
              <div className="dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
            <div className="card-content">
              <div className="code-line"></div>
              <div className="code-line short"></div>
              <div className="code-line"></div>
              <div className="code-line medium"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
