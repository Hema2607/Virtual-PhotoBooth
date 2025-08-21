"use client"
import { motion } from "framer-motion"

const PhotoPreview = ({ photo, onRetake, onOk, photoCount }) => {
  return (
    <motion.div
      className="preview-container"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="progress-indicator">Photo {photoCount} of 3</div>

      <div className="preview-frame">
        <img src={photo || "/placeholder.svg"} alt={`Preview ${photoCount}`} className="preview-image" />
      </div>

      <div className="preview-controls">
        <motion.button
          className="preview-btn retake-btn"
          onClick={onRetake}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Retake
        </motion.button>

        <motion.button
          className="preview-btn ok-btn"
          onClick={onOk}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          OK
        </motion.button>
      </div>
    </motion.div>
  )
}

export default PhotoPreview
