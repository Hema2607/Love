"use client"

import { useState, useEffect } from "react"
import "./WelcomeSection.css"

const WelcomeSection = () => {
  const [currentPhrase, setCurrentPhrase] = useState(0)

  const phrases = [
    "20 vasayu aagiducha unaku eruma maadu 💖",
    "Ipo aachum urupu da 💕",
    "En torture ehhh ena nalla pathuko sariya ✨",
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPhrase((prev) => (prev + 1) % phrases.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [phrases.length])

  return (
    <section className="welcome-section">
      {/* Floating Hearts Background */}
      <div className="floating-hearts">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="heart">
            ❤️
          </div>
        ))}
      </div>

      {/* Sparkles */}
      <div className="sparkles">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="sparkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          >
            ✨
          </div>
        ))}
      </div>

      <div className="welcome-content">
        <h1 className="welcome-title dancing-script">Varuga Varuga Porandha Naal Boy ❤️</h1>

        <div className="rotating-phrases">
          <p className="phrase poppins" key={currentPhrase}>
            {phrases[currentPhrase]}
          </p>
        </div>
      </div>

      <div className="scroll-indicator">↓</div>
    </section>
  )
}

export default WelcomeSection
