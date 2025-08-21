"use client"

import { useState, useEffect } from "react"
import "./CountdownTimer.css"

interface CountdownTimerProps {
  targetDate: Date
  onComplete: () => void
}

const CountdownTimer = ({ targetDate, onComplete }: CountdownTimerProps) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })
  const [showConfetti, setShowConfetti] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime()
      const distance = targetDate.getTime() - now

      if (distance < 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        setShowConfetti(true)
        setTimeout(() => {
          onComplete()
        }, 3000)
        clearInterval(timer)
        return
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24))
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((distance % (1000 * 60)) / 1000)

      setTimeLeft({ days, hours, minutes, seconds })
    }, 1000)

    return () => clearInterval(timer)
  }, [targetDate, onComplete])

  return (
    <section className="countdown-section">
      {showConfetti && (
        <div className="confetti-container">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="confetti"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      )}

      <div className="countdown-content fade-in">
        <h2 className="countdown-title dancing-script">Innum un porandha naal ku ivlo neram iruku da.. </h2>

        <div className="countdown-grid">
          <div className="time-unit">
            <div className="time-number">{timeLeft.days}</div>
            <div className="time-label">Days</div>
          </div>
          <div className="time-unit">
            <div className="time-number">{timeLeft.hours}</div>
            <div className="time-label">Hours</div>
          </div>
          <div className="time-unit">
            <div className="time-number">{timeLeft.minutes}</div>
            <div className="time-label">Minutes</div>
          </div>
          <div className="time-unit">
            <div className="time-number">{timeLeft.seconds}</div>
            <div className="time-label">Seconds</div>
          </div>
        </div>

        <p className="countdown-message poppins">Ennaikum nee nalla irukanum. En aasirvadham unaku epovume irukum 💕</p>
      </div>
    </section>
  )
}

export default CountdownTimer
