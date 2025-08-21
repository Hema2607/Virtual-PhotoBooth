"use client"

import { Button } from "@/components/ui/button"
import { Check, RotateCcw } from "lucide-react"

interface PhotoPreviewProps {
  photo: string
  onRetake: () => void
  onOk: () => void
  photoCount: number
}

export default function PhotoPreview({ photo, onRetake, onOk, photoCount }: PhotoPreviewProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      {/* Progress Indicator */}
      <div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="bg-white/10 backdrop-blur-lg rounded-full px-6 py-3 border border-white/20">
          <span className="text-white font-semibold">Photo {photoCount} of 3</span>
        </div>
      </div>

      <div className="max-w-2xl w-full">
        <h2 className="text-3xl font-bold text-white text-center mb-8">How does this look?</h2>

        {/* Photo Preview */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 mb-8">
          <img
            src={photo || "/placeholder.svg"}
            alt={`Photo ${photoCount}`}
            className="w-full h-auto"
            style={{ maxHeight: "60vh" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 justify-center">
          <Button
            onClick={onRetake}
            variant="outline"
            size="lg"
            className="bg-white/10 border-white/20 text-white hover:bg-white/20 font-semibold py-4 px-8 rounded-full transform hover:scale-105 transition-all duration-200"
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            Retake
          </Button>

          <Button
            onClick={onOk}
            size="lg"
            className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold py-4 px-8 rounded-full transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <Check className="w-5 h-5 mr-2" />
            Perfect!
          </Button>
        </div>
      </div>
    </div>
  )
}
