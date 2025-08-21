"use client"

import { useState, useRef } from "react"
import { motion } from "framer-motion"
import html2canvas from "html2canvas"

const PhotoCard = ({ photos, onRestart }) => {
  const [activeFilter, setActiveFilter] = useState("none")
  const cardRef = useRef(null)

  const filters = [
    { name: "none", label: "Original" },
    { name: "vintage", label: "Vintage" },
    { name: "monochrome", label: "B&W" },
    { name: "gold", label: "Gold" },
  ]

  const downloadCard = async () => {
    if (!cardRef.current) return

    try {
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: "#ffffff",
        scale: 2,
      })

      const link = document.createElement("a")
      link.download = `photobooth-${Date.now()}.png`
      link.href = canvas.toDataURL()
      link.click()
    } catch (error) {
      console.error("Error downloading photo:", error)
    }
  }

  return (
    <motion.div
      className="card-container"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="filter-controls">
        {filters.map((filter) => (
          <motion.button
            key={filter.name}
            className={`filter-btn ${activeFilter === filter.name ? "active" : ""}`}
            onClick={() => setActiveFilter(filter.name)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {filter.label}
          </motion.button>
        ))}
      </div>

      <div ref={cardRef} className={`photo-strip ${activeFilter !== "none" ? `filter-${activeFilter}` : ""}`}>
        {photos.map((photo, index) => (
          <motion.img
            key={index}
            src={photo}
            alt={`Photo ${index + 1}`}
            className="strip-photo"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          />
        ))}
      </div>

      <div style={{ display: "flex", gap: "1rem" }}>
        <motion.button
          className="download-btn"
          onClick={downloadCard}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Download Photo Card
        </motion.button>

        <motion.button
          className="preview-btn retake-btn"
          onClick={onRestart}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Start Over
        </motion.button>
      </div>
    </motion.div>
  )
}

export default PhotoCard
