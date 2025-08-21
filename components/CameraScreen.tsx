"use client"

import { useRef, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Camera, RotateCcw, AlertCircle, Palette } from "lucide-react"

interface CameraScreenProps {
  onCapture: (photoDataUrl: string) => void
  photoCount: number
}

const filters = [
  { name: "Normal", class: "", icon: "🌟" },
  { name: "Vintage", class: "sepia(80%) contrast(120%)", icon: "📸" },
  { name: "B&W", class: "grayscale(100%)", icon: "⚫" },
  { name: "Cool", class: "hue-rotate(180deg) saturate(120%)", icon: "❄️" },
  { name: "Warm", class: "hue-rotate(30deg) saturate(130%)", icon: "🔥" },
  { name: "Dreamy", class: "blur(0.5px) brightness(110%) saturate(150%)", icon: "✨" },
  { name: "Pop", class: "contrast(150%) saturate(200%)", icon: "🎨" },
  { name: "Retro", class: "sepia(50%) hue-rotate(315deg) saturate(120%)", icon: "🌈" },
]

export default function CameraScreen({ onCapture, photoCount }: CameraScreenProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [error, setError] = useState<string>("")
  const [countdown, setCountdown] = useState<number | null>(null)
  const [isCapturing, setIsCapturing] = useState(false)
  const [selectedFilter, setSelectedFilter] = useState(0)
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    let mounted = true

    const initCamera = async () => {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: {
            width: { ideal: 1280 },
            height: { ideal: 720 },
            facingMode: "user",
          },
        })

        if (mounted) {
          setStream(mediaStream)
          if (videoRef.current) {
            videoRef.current.srcObject = mediaStream
          }
          setError("")
        }
      } catch (err) {
        console.log("[v0] Camera access error:", err)
        if (mounted) {
          setError("Camera access denied. Please allow camera permissions and refresh the page.")
        }
      }
    }

    initCamera()

    return () => {
      mounted = false
      if (stream) {
        stream.getTracks().forEach((track) => track.stop())
      }
    }
  }, [])

  const retryCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: "user",
        },
      })
      setStream(mediaStream)
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
      }
      setError("")
    } catch (err) {
      console.log("[v0] Camera retry error:", err)
      setError("Camera access denied. Please allow camera permissions and refresh the page.")
    }
  }

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return

    setIsCapturing(true)
    setCountdown(3)

    const countdownInterval = setInterval(() => {
      setCountdown((prev) => {
        if (prev === 1) {
          clearInterval(countdownInterval)
          takePhoto()
          return null
        }
        return prev! - 1
      })
    }, 1000)
  }

  const takePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return

    const canvas = canvasRef.current
    const video = videoRef.current
    const context = canvas.getContext("2d")

    if (context) {
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight

      // Apply filter to canvas context
      context.filter = filters[selectedFilter].class

      // Flip the image horizontally for mirror effect
      context.scale(-1, 1)
      context.drawImage(video, -canvas.width, 0, canvas.width, canvas.height)

      const photoDataUrl = canvas.toDataURL("image/jpeg", 0.9)
      onCapture(photoDataUrl)
    }

    setIsCapturing(false)
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <div className="bg-red-50 rounded-3xl p-8 border-2 border-red-200 shadow-xl max-w-md mx-auto text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Camera Access Required</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <Button
            onClick={retryCamera}
            className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Try Again
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 text-4xl animate-bounce">🌟</div>
        <div className="absolute top-20 right-20 text-3xl animate-pulse">✨</div>
        <div className="absolute bottom-20 left-20 text-3xl animate-bounce delay-300">💫</div>
        <div className="absolute bottom-10 right-10 text-4xl animate-pulse delay-500">🎉</div>
      </div>

      {/* Progress Indicator */}
      <div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-full px-6 py-3 border-2 border-pink-200 shadow-lg">
          <span className="text-gray-800 font-bold">Photo {photoCount} of 3</span>
        </div>
      </div>

      {/* Camera Container */}
      <div className="relative max-w-2xl w-full">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-gradient-to-r from-pink-300 to-purple-300">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-auto transform scale-x-[-1]"
            style={{
              maxHeight: "60vh",
              filter: filters[selectedFilter].class,
            }}
          />

          {/* Countdown Overlay */}
          {countdown && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <div className="text-8xl font-bold text-white animate-pulse">{countdown}</div>
            </div>
          )}

          {/* Camera Flash Effect */}
          {isCapturing && countdown === null && (
            <div className="absolute inset-0 bg-white animate-ping opacity-75"></div>
          )}
        </div>

        <div className="mt-6 bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-4 border-2 border-pink-200 shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-bold text-gray-800 flex items-center">
              <Palette className="w-5 h-5 mr-2 text-pink-500" />
              Choose Filter
            </h3>
            <Button
              onClick={() => setShowFilters(!showFilters)}
              variant="outline"
              size="sm"
              className="border-pink-300 text-pink-600 hover:bg-pink-100"
            >
              {showFilters ? "Hide" : "Show"} All
            </Button>
          </div>

          <div
            className={`grid transition-all duration-300 ${showFilters ? "grid-cols-4 gap-3" : "grid-cols-8 gap-2"}`}
          >
            {filters.slice(0, showFilters ? 8 : 8).map((filter, index) => (
              <button
                key={index}
                onClick={() => setSelectedFilter(index)}
                className={`p-3 rounded-xl border-2 transition-all duration-200 hover:scale-105 ${
                  selectedFilter === index
                    ? "border-pink-400 bg-gradient-to-r from-pink-100 to-purple-100 shadow-lg"
                    : "border-gray-200 bg-white hover:border-pink-300 hover:bg-pink-50"
                }`}
              >
                <div className="text-2xl mb-1">{filter.icon}</div>
                <div
                  className={`text-xs font-medium ${showFilters ? "block" : "hidden"} ${
                    selectedFilter === index ? "text-pink-600" : "text-gray-600"
                  }`}
                >
                  {filter.name}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Capture Button */}
        <div className="flex justify-center mt-6">
          <Button
            onClick={capturePhoto}
            disabled={isCapturing}
            size="lg"
            className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-bold py-6 px-10 rounded-full transform hover:scale-110 transition-all duration-200 shadow-xl hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed border-4 border-white"
          >
            <Camera className="w-6 h-6 mr-3" />
            {isCapturing ? "Capturing..." : "Take Photo"}
          </Button>
        </div>
      </div>

      <canvas ref={canvasRef} className="hidden" />
    </div>
  )
}
