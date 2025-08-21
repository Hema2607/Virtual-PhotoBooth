"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Check } from "lucide-react"

interface FilterSelectionProps {
  photo: string
  onFilterSelect: (filter: string) => void
  onBack: () => void
}

const filters = [
  { name: "Original", value: "none", preview: "No filter" },
  { name: "Vintage", value: "sepia(100%) contrast(120%)", preview: "Warm & nostalgic" },
  { name: "B&W", value: "grayscale(100%) contrast(110%)", preview: "Classic black & white" },
  { name: "Cool", value: "hue-rotate(180deg) saturate(120%)", preview: "Cool blue tones" },
  { name: "Warm", value: "hue-rotate(30deg) saturate(130%)", preview: "Warm golden tones" },
  { name: "Dreamy", value: "blur(0.5px) brightness(110%) saturate(130%)", preview: "Soft & dreamy" },
  { name: "Pop", value: "contrast(130%) saturate(150%)", preview: "Vibrant colors" },
  { name: "Retro", value: "sepia(50%) hue-rotate(320deg) saturate(120%)", preview: "Retro vibes" },
]

export default function FilterSelection({ photo, onFilterSelect, onBack }: FilterSelectionProps) {
  const [selectedFilter, setSelectedFilter] = useState("none")

  const handleFilterSelect = (filterValue: string) => {
    setSelectedFilter(filterValue)
    onFilterSelect(filterValue)
  }

  return (
    <div className="min-h-screen bg-white p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <Button
            onClick={onBack}
            variant="outline"
            className="border-2 border-gray-300 hover:border-pink-400 bg-transparent"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <h2 className="text-2xl font-bold text-gray-800">Choose Your Filter ✨</h2>
          <div className="w-20" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Preview */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-700">Preview</h3>
            <div className="bg-gray-100 rounded-2xl p-4">
              <img
                src={photo || "/placeholder.svg"}
                alt="Preview"
                className="w-full h-80 object-cover rounded-xl transition-all duration-300"
                style={{ filter: selectedFilter }}
              />
            </div>
          </div>

          {/* Filter Options */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-700">Filters</h3>
            <div className="grid grid-cols-2 gap-3 max-h-80 overflow-y-auto">
              {filters.map((filter) => (
                <button
                  key={filter.value}
                  onClick={() => handleFilterSelect(filter.value)}
                  className={`relative p-3 rounded-xl border-2 transition-all duration-200 ${
                    selectedFilter === filter.value
                      ? "border-pink-500 bg-pink-50"
                      : "border-gray-200 hover:border-pink-300 bg-white"
                  }`}
                >
                  <div className="aspect-square mb-2 overflow-hidden rounded-lg">
                    <img
                      src={photo || "/placeholder.svg"}
                      alt={filter.name}
                      className="w-full h-full object-cover"
                      style={{ filter: filter.value }}
                    />
                  </div>
                  <div className="text-sm font-medium text-gray-800">{filter.name}</div>
                  <div className="text-xs text-gray-500">{filter.preview}</div>
                  {selectedFilter === filter.value && (
                    <div className="absolute top-2 right-2 bg-pink-500 rounded-full p-1">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
