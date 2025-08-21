"use client"

import React from "react"
import { motion } from "framer-motion"

const WelcomeScreen = ({ onStart }) => {
  const [curtainsOpen, setCurtainsOpen] = React.useState(false)

  const handleGetStarted = () => {
    setCurtainsOpen(true)
    setTimeout(() => {
      onStart()
    }, 1000)
  }

  return (
    <div className="welcome-container">
      <motion.div
        className="curtain curtain-left"
        animate={{ x: curtainsOpen ? "-100%" : 0 }}
        transition={{ duration: 1, ease: "easeInOut" }}
      />

      <motion.div
        className="curtain curtain-right"
        animate={{ x: curtainsOpen ? "100%" : 0 }}
        transition={{ duration: 1, ease: "easeInOut" }}
      />

      <motion.div
        className="welcome-content"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <h1 className="welcome-title">Virtual Photobooth</h1>
        <p className="welcome-subtitle">Capture your fun moments with effects!</p>

        <motion.button
          className="get-started-btn"
          onClick={handleGetStarted}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Get Started
        </motion.button>
      </motion.div>
    </div>
  )
}

export default WelcomeScreen
