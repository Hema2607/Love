"use client"

import { useEffect } from "react"
import "./Modal.css"

interface ModalProps {
  photo: {
    url: string
    caption: string
  }
  onClose: () => void
}

const Modal = ({ photo, onClose }: ModalProps) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose()
      }
    }

    document.addEventListener("keydown", handleEscape)
    document.body.style.overflow = "hidden"

    return () => {
      document.removeEventListener("keydown", handleEscape)
      document.body.style.overflow = "unset"
    }
  }, [onClose])

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ×
        </button>

        <div className="modal-image-container">
          <img src={photo.url || "/placeholder.svg"} alt="Enlarged photo" className="modal-image" />
        </div>

        <p className="modal-caption poppins">{photo.caption}</p>
      </div>
    </div>
  )
}

export default Modal
