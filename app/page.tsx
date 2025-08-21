"use client"

import { useState } from "react"
import WelcomeSection from "../components/WelcomeSection"
import CountdownTimer from "../components/CountdownTimer"
import PortraitWall from "../components/PortraitWall"
import MusicToggle from "../components/MusicToggle"
import "./styles.css"

export default function App() {
  const [showPortraitWall, setShowPortraitWall] = useState(false)
  const [playMusic, setPlayMusic] = useState(false)

  const targetDate = new Date(2025, 7, 22, 0, 0, 0) // March 14, 2025 at 6:00 PM

  const handleCountdownComplete = () => {
    setShowPortraitWall(true)
    setPlayMusic(true)
  }

  return (
    <div className="romantic-gradient">
      <MusicToggle isPlaying={playMusic} onToggle={setPlayMusic} />

      <WelcomeSection />

      {!showPortraitWall ? (
        <CountdownTimer targetDate={targetDate} onComplete={handleCountdownComplete} />
      ) : (
        <PortraitWall />
      )}
    </div>
  )
}
