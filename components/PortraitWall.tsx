"use client"

import { useState } from "react"
import Modal from "./Modal"
import "./PortraitWall.css"

const PortraitWall = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null)

  // Photo data - replace URLs with your actual photos
  const photos = [
    {
      url: "/img1.jpg",
      caption: "Nambaloda sorry ennoda firstever areohub and metro moment adhuvum unkooda!!! 💕",
    },
    {
      url: "img2.jpg",
      caption: "Enga clg takashashila nyabagam iruka da eruma... ❤️",
    },
    {
      url: "/img3.jpg",
      caption: "Neeyum nanum ore maari dress potukitu onna veliya nptel ezhudha ponom!!! ✨",
    },
    {
      url: "img4.jpg",
      caption: "Our first ever temple date and anga namba okarndhutu romba neram pesitu irundhom da... 😊",
    },
    {
      url: "img5.jpg",
      caption: "This pic is accidental but nambaloda oru memorable hug la!!! 📸",
    },
    {
      url: "img6.jpg",
      caption: "Nee en clg ku first time vandha, namba day full ah jolly ah irundhom la... 💎",
    },
    {
      url: "img7.jpg",
      caption: "A sudden pose and a very pretty capture. Anniku una pose kuduka vekuradhuku na patta kashtam irukee.. Abahhhh... 🌟",
    },
    {
      url: "img8.jpg",
      caption: "Na first time kfc chicken saptan and this photo also seems too cute 🌍",
    },
    {
      url: "img10.jpg",
      caption: "Bang Bang Bang... 🎁",
    },
    {
      url: "img9.jpg",
      caption: "Enala indha naal ah marakave mudiyadhu da our first meet, first kiss and first hug and everything 🏰",
    },
    {
      url: "img12.jpg",
      caption: "Ena vitutu poga matala, pinky promise pannu mama... 👑",
    },
    {
      url: "img11.jpg",
      caption: "Kannum kannum kollai adithal kadhal enbadhu artham!!!",
    },
  ]

  return (
    <section className="portrait-wall-section slide-up">
      <div className="portrait-content">
        <h2 className="portrait-title dancing-script">Namba serndhu vazhndha tharunangal... idho en aasai erumakaga...</h2>

        <div className="photo-grid">
          {photos.map((photo, index) => (
            <div
              key={index}
              className="photo-item"
              onClick={() => setSelectedPhoto(index)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <img src={photo.url || "/placeholder.svg"} alt={`Memory ${index + 1}`} className="photo-image" />
              <div className="photo-overlay">
                <span className="photo-number">{index + 1}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedPhoto !== null && <Modal photo={photos[selectedPhoto]} onClose={() => setSelectedPhoto(null)} />}
    </section>
  )
}

export default PortraitWall
