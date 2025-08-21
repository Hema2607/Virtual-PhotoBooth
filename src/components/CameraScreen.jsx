"use client"

import { useRef, useEffect, useState } from "react"
import { motion } from "framer-motion"

const CameraScreen = ({ onCapture, photoCount }) => {
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const [stream, setStream] = useState(null)
  const [showFlash, setShowFlash] = useState(false)

  useEffect(() => {
    startCamera()
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop())
      }
    }
  }, [])

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { width: 400, height: 300 },
      })
      setStream(mediaStream)
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
      }
    } catch (error) {
      console.error("Error accessing camera:", error)
    }
  }

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return

    const canvas = canvasRef.current
    const video = videoRef.current
    const context = canvas.getContext("2d")

    canvas.width = video.videoWidth
    canvas.height = video.videoHeight

    context.drawImage(video, 0, 0, canvas.width, canvas.height)

    // Flash effect
    setShowFlash(true)
    setTimeout(() => setShowFlash(false), 200)

    const photoDataUrl = canvas.toDataURL("image/png")
    onCapture(photoDataUrl)
  }

  return (
    <motion.div
      className="camera-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="progress-indicator">Photo {photoCount} of 3</div>

      <div className="camera-frame">
        <video ref={videoRef} className="video-feed" autoPlay playsInline muted />

        {showFlash && (
          <motion.div
            className="flash-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
        )}
      </div>

      <div className="camera-controls">
        <motion.button
          className="capture-btn"
          onClick={capturePhoto}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        />
      </div>

      <canvas ref={canvasRef} style={{ display: "none" }} />
    </motion.div>
  )
}

export default CameraScreen
