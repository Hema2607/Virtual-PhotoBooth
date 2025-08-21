"use client"

import { useState } from "react"
import WelcomeScreen from "@/components/WelcomeScreen"
import CameraScreen from "@/components/CameraScreen"
import PhotoPreview from "@/components/PhotoPreview"
import PhotoCard from "@/components/PhotoCard"
import FilterSelection from "@/components/FilterSelection"

export default function PhotoboothApp() {
  const [currentScreen, setCurrentScreen] = useState("welcome")
  const [photos, setPhotos] = useState<string[]>([])
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0)
  const [previewPhoto, setPreviewPhoto] = useState<string | null>(null)
  const [selectedFilter, setSelectedFilter] = useState("none")

  const handleStart = () => {
    setCurrentScreen("camera")
  }

  const handlePhotoCapture = (photoDataUrl: string) => {
    setPreviewPhoto(photoDataUrl)
    setCurrentScreen("preview")
  }

  const handleRetake = () => {
    setPreviewPhoto(null)
    setCurrentScreen("camera")
  }

  const handleFilterSelect = (filter: string) => {
    setSelectedFilter(filter)
    setCurrentScreen("preview")
  }

  const handlePhotoOk = () => {
    const canvas = document.createElement("canvas")
    const ctx = canvas.getContext("2d")
    const img = new Image()

    img.onload = () => {
      canvas.width = img.width
      canvas.height = img.height

      if (selectedFilter !== "none") {
        ctx!.filter = selectedFilter
      }

      ctx!.drawImage(img, 0, 0)
      const filteredPhoto = canvas.toDataURL("image/jpeg", 0.9)

      const newPhotos = [...photos, filteredPhoto]
      setPhotos(newPhotos)
      setCurrentPhotoIndex(currentPhotoIndex + 1)
      setPreviewPhoto(null)
      setSelectedFilter("none")

      if (newPhotos.length >= 3) {
        setCurrentScreen("card")
      } else {
        setCurrentScreen("camera")
      }
    }

    img.src = previewPhoto!
  }

  const handleSelectFilter = () => {
    setCurrentScreen("filter")
  }

  const handleRestart = () => {
    setPhotos([])
    setCurrentPhotoIndex(0)
    setPreviewPhoto(null)
    setSelectedFilter("none")
    setCurrentScreen("welcome")
  }

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {currentScreen === "welcome" && <WelcomeScreen onStart={handleStart} />}
      {currentScreen === "camera" && <CameraScreen onCapture={handlePhotoCapture} photoCount={currentPhotoIndex + 1} />}
      {currentScreen === "preview" && (
        <PhotoPreview
          photo={previewPhoto!}
          onRetake={handleRetake}
          onOk={handlePhotoOk}
          onSelectFilter={handleSelectFilter}
          photoCount={currentPhotoIndex + 1}
        />
      )}
      {currentScreen === "filter" && (
        <FilterSelection
          photo={previewPhoto!}
          onFilterSelect={handleFilterSelect}
          onBack={() => setCurrentScreen("preview")}
        />
      )}
      {currentScreen === "card" && <PhotoCard photos={photos} onRestart={handleRestart} />}
    </div>
  )
}
