"use client"

import { useState } from "react"
import WelcomeScreen from "./components/WelcomeScreen"
import CameraScreen from "./components/CameraScreen"
import PhotoPreview from "./components/PhotoPreview"
import PhotoCard from "./components/PhotoCard"

function App() {
  const [currentScreen, setCurrentScreen] = useState("welcome")
  const [photos, setPhotos] = useState([])
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0)
  const [previewPhoto, setPreviewPhoto] = useState(null)

  const handleStart = () => {
    setCurrentScreen("camera")
  }

  const handlePhotoCapture = (photoDataUrl) => {
    setPreviewPhoto(photoDataUrl)
    setCurrentScreen("preview")
  }

  const handleRetake = () => {
    setPreviewPhoto(null)
    setCurrentScreen("camera")
  }

  const handlePhotoOk = () => {
    const newPhotos = [...photos, previewPhoto]
    setPhotos(newPhotos)
    setCurrentPhotoIndex(currentPhotoIndex + 1)
    setPreviewPhoto(null)

    if (newPhotos.length >= 3) {
      setCurrentScreen("card")
    } else {
      setCurrentScreen("camera")
    }
  }

  const handleRestart = () => {
    setPhotos([])
    setCurrentPhotoIndex(0)
    setPreviewPhoto(null)
    setCurrentScreen("welcome")
  }

  return (
    <div className="app">
      {currentScreen === "welcome" && <WelcomeScreen onStart={handleStart} />}

      {currentScreen === "camera" && <CameraScreen onCapture={handlePhotoCapture} photoCount={currentPhotoIndex + 1} />}

      {currentScreen === "preview" && (
        <PhotoPreview
          photo={previewPhoto}
          onRetake={handleRetake}
          onOk={handlePhotoOk}
          photoCount={currentPhotoIndex + 1}
        />
      )}

      {currentScreen === "card" && <PhotoCard photos={photos} onRestart={handleRestart} />}
    </div>
  )
}

export default App
