"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Camera, Sparkles, Star, Heart } from "lucide-react"

interface WelcomeScreenProps {
  onStart: () => void
}

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  const [curtainOpen, setCurtainOpen] = useState(false)
  const [showContent, setShowContent] = useState(true)

  const handleStart = () => {
    setCurtainOpen(true)
    setTimeout(() => {
      onStart()
    }, 1200)
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          >
            {i % 4 === 0 && <Heart className="w-4 h-4 text-pink-400 opacity-60" />}
            {i % 4 === 1 && <Star className="w-3 h-3 text-yellow-400 opacity-60" />}
            {i % 4 === 2 && <Sparkles className="w-3 h-3 text-purple-400 opacity-60" />}
            {i % 4 === 3 && <div className="w-2 h-2 bg-blue-400 rounded-full opacity-60" />}
          </div>
        ))}
      </div>

      <div className="absolute inset-0 flex">
        <div
          className={`w-1/2 h-full bg-gradient-to-r from-rose-500 to-pink-500 transform transition-transform duration-1200 ease-in-out ${
            curtainOpen ? "-translate-x-full" : "translate-x-0"
          }`}
          style={{
            boxShadow: "inset -20px 0 40px rgba(0,0,0,0.2)",
          }}
        />
        <div
          className={`w-1/2 h-full bg-gradient-to-l from-rose-500 to-pink-500 transform transition-transform duration-1200 ease-in-out ${
            curtainOpen ? "translate-x-full" : "translate-x-0"
          }`}
          style={{
            boxShadow: "inset 20px 0 40px rgba(0,0,0,0.2)",
          }}
        />
      </div>

      <div
        className={`relative z-10 text-center transform transition-all duration-1000 ${
          showContent ? "opacity-100 scale-100" : "opacity-0 scale-95"
        }`}
      >
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-12 border-2 border-gray-200 shadow-2xl max-w-md mx-auto">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="bg-gradient-to-br from-pink-500 to-purple-600 p-4 rounded-full animate-pulse">
                <Camera className="w-16 h-16 text-white" />
              </div>
              <div className="absolute -top-2 -right-2 bg-yellow-400 rounded-full p-1 animate-spin">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          <h1 className="text-4xl font-bold text-gray-800 mb-4 font-serif">Virtual Photobooth</h1>

          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            ✨ Strike a pose and capture amazing memories! Take 3 photos and create your personalized photo strip with
            beautiful filters.
          </p>

          <Button
            onClick={handleStart}
            size="lg"
            className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-semibold py-4 px-8 rounded-full transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl animate-pulse hover:animate-none"
          >
            <Camera className="w-5 h-5 mr-2" />
            Get Started! 📸
          </Button>
        </div>
      </div>
    </div>
  )
}
