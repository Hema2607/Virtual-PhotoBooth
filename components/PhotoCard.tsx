"use client"

import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { Download, RotateCcw, Heart, Star, Sparkles } from "lucide-react"

interface PhotoCardProps {
  photos: string[]
  onRestart: () => void
}

export default function PhotoCard({ photos, onRestart }: PhotoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)

  const downloadPhotoStrip = () => {
    if (!cardRef.current) return

    const canvas = document.createElement("canvas")
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const cardWidth = 400
    const cardHeight = 900
    const photoHeight = 180
    const spacing = 25

    canvas.width = cardWidth
    canvas.height = cardHeight

    const gradient = ctx.createLinearGradient(0, 0, 0, cardHeight)
    gradient.addColorStop(0, "#fce7f3") // Very light pink
    gradient.addColorStop(0.3, "#f3e8ff") // Very light purple
    gradient.addColorStop(0.7, "#fef3c7") // Very light yellow
    gradient.addColorStop(1, "#ecfdf5") // Very light green
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, cardWidth, cardHeight)

    ctx.strokeStyle = "#f8fafc" // Very light gray-blue
    ctx.lineWidth = 8
    ctx.strokeRect(10, 10, cardWidth - 20, cardHeight - 20)

    // Header
    ctx.fillStyle = "#374151" // Soft dark gray instead of white
    ctx.font = "bold 28px Arial"
    ctx.textAlign = "center"
    ctx.fillText("✨ Virtual Photobooth ✨", cardWidth / 2, 50)

    ctx.font = "18px Arial"
    ctx.fillStyle = "#6b7280" // Medium gray
    ctx.fillText(new Date().toLocaleDateString(), cardWidth / 2, 80)

    // Load and draw photos
    let loadedPhotos = 0
    photos.forEach((photo, index) => {
      const img = new Image()
      img.onload = () => {
        const y = 120 + index * (photoHeight + spacing)
        const photoWidth = cardWidth - 60

        ctx.fillStyle = "#ffffff" // Pure white frame
        ctx.fillRect(25, y - 10, photoWidth + 10, photoHeight + 20)

        ctx.fillStyle = "rgba(156, 163, 175, 0.1)" // Very light gray shadow
        ctx.fillRect(30, y - 5, photoWidth, photoHeight + 10)

        // Draw photo
        ctx.drawImage(img, 30, y, photoWidth, photoHeight)

        ctx.fillStyle = "#f8fafc" // Very light background
        ctx.fillRect(30, y - 5, 35, 30)
        ctx.fillStyle = "#ec4899" // Soft pink for number
        ctx.font = "bold 16px Arial"
        ctx.textAlign = "center"
        ctx.fillText(`${index + 1}`, 47, y + 15)

        loadedPhotos++
        if (loadedPhotos === photos.length) {
          ctx.fillStyle = "#6b7280" // Medium gray
          ctx.font = "20px Arial"
          ctx.textAlign = "center"
          ctx.fillText("Made with 💖 & ✨", cardWidth / 2, cardHeight - 40)

          // Download
          const link = document.createElement("a")
          link.download = `photobooth-${Date.now()}.png`
          link.href = canvas.toDataURL()
          link.click()
        }
      }
      img.src = photo
    })
  }

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 text-4xl animate-spin">🌟</div>
        <div className="absolute top-20 right-20 text-3xl animate-bounce">🎉</div>
        <div className="absolute bottom-20 left-20 text-3xl animate-pulse">✨</div>
        <div className="absolute bottom-10 right-10 text-4xl animate-bounce delay-300">💫</div>
        <div className="absolute top-1/2 left-10 text-2xl animate-ping">🎨</div>
        <div className="absolute top-1/3 right-10 text-2xl animate-pulse delay-700">🌈</div>
      </div>

      <div className="max-w-md w-full relative z-10">
        <div className="text-center mb-8">
          <h2 className="text-5xl font-bold bg-gradient-to-r from-rose-400 via-pink-400 to-purple-400 bg-clip-text text-transparent mb-2">
            Your Photo Strip!
          </h2>
          <div className="flex items-center justify-center text-gray-600">
            <Sparkles className="w-5 h-5 mr-2 text-rose-400" />
            <span className="font-medium">Ready to share & download</span>
            <Sparkles className="w-5 h-5 ml-2 text-pink-400" />
          </div>
        </div>

        <div
          ref={cardRef}
          className="relative bg-gradient-to-br from-rose-200 via-pink-200 to-purple-200 rounded-3xl p-1 shadow-2xl transform hover:scale-105 transition-all duration-300 mb-8"
        >
          <div className="bg-white rounded-3xl p-6 relative overflow-hidden">
            {/* Decorative background pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-4 left-4 text-6xl">🌟</div>
              <div className="absolute top-4 right-4 text-4xl">✨</div>
              <div className="absolute bottom-4 left-4 text-4xl">💫</div>
              <div className="absolute bottom-4 right-4 text-6xl">🎉</div>
            </div>

            {/* Header */}
            <div className="text-center mb-6 relative z-10">
              <div className="flex items-center justify-center mb-2">
                <Star className="w-6 h-6 text-rose-500 mr-2" />
                <h3 className="text-2xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
                  Virtual Photobooth
                </h3>
                <Star className="w-6 h-6 text-pink-500 ml-2" />
              </div>
              <p className="text-gray-500 text-sm font-medium">{new Date().toLocaleDateString()}</p>
              <div className="w-20 h-1 bg-gradient-to-r from-rose-400 to-pink-400 rounded-full mx-auto mt-2"></div>
            </div>

            {/* Photos */}
            <div className="space-y-4 relative z-10">
              {photos.map((photo, index) => (
                <div key={index} className="relative group">
                  <div className="bg-gradient-to-r from-rose-100 to-pink-100 p-3 rounded-2xl shadow-lg transform group-hover:scale-105 transition-all duration-200">
                    <div className="relative">
                      <img
                        src={photo || "/placeholder.svg"}
                        alt={`Photo ${index + 1}`}
                        className="w-full h-36 object-cover rounded-xl shadow-md"
                      />
                      <div className="absolute top-2 left-2 bg-white/90 rounded-full w-8 h-8 flex items-center justify-center shadow-md">
                        <span className="text-sm font-bold text-rose-500">{index + 1}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="text-center mt-6 relative z-10">
              <div className="w-20 h-1 bg-gradient-to-r from-rose-300 to-pink-300 rounded-full mx-auto mb-3"></div>
              <div className="flex items-center justify-center text-gray-600 text-sm font-medium">
                <span>Made with</span>
                <Heart className="w-4 h-4 mx-2 text-red-400 fill-current animate-pulse" />
                <span>& magic</span>
                <Sparkles className="w-4 h-4 ml-2 text-pink-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 justify-center">
          <Button
            onClick={downloadPhotoStrip}
            size="lg"
            className="bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-500 hover:to-teal-500 text-white font-bold py-4 px-8 rounded-full transform hover:scale-110 transition-all duration-200 shadow-xl hover:shadow-2xl border-4 border-white"
          >
            <Download className="w-5 h-5 mr-2" />
            Download
          </Button>

          <Button
            onClick={onRestart}
            variant="outline"
            size="lg"
            className="bg-gradient-to-r from-rose-100 to-pink-100 border-2 border-rose-300 text-rose-700 hover:bg-gradient-to-r hover:from-rose-200 hover:to-pink-200 font-bold py-4 px-8 rounded-full transform hover:scale-110 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            New Session
          </Button>
        </div>
      </div>
    </div>
  )
}
