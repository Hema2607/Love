"use client"

import { useEffect, useRef } from "react"
import "./MusicToggle.css"

interface MusicToggleProps {
  isPlaying: boolean
  onToggle: (playing: boolean) => void
}

const MusicToggle = ({ isPlaying, onToggle }: MusicToggleProps) => {
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio
        .play()
        .catch((err) => {
          // Ignore "interrupted by pause" and NotAllowedError
          if (
            err.name !== "NotAllowedError" &&
            !err.message.includes("interrupted by a call to pause")
          ) {
            console.error(err)
          }
        })
    } else {
      audio.pause()
    }
  }, [isPlaying])

  return (
    <div className="music-toggle">
      <button
        className="music-button"
        onClick={() => onToggle(!isPlaying)}
        aria-label={isPlaying ? "Pause music" : "Play music"}
      >
        {isPlaying ? "🔊" : "🔇"}
      </button>

      <audio ref={audioRef} loop preload="auto">
        <source src="/audio/melody-351201.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
    </div>
  )
}

export default MusicToggle
