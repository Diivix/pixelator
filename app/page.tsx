"use client"

import { useCallback, useState } from "react"
import { PixelGrid } from "@/components/pixel-grid"
import { GridControls } from "@/components/grid-controls"

export default function Page() {
  const [width, setWidth] = useState(16)
  const [height, setHeight] = useState(16)
  const [pixelColor, setPixelColor] = useState("#d95000")
  const [backgroundColor, setBackgroundColor] = useState("#000000")
  const [pixelBorder, setPixelBorder] = useState(true)
  const [pixels, setPixels] = useState<(string | null)[][]>(
    Array(height)
      .fill(null)
      .map(() => Array(width).fill(null))
  )

  const handlePixelClick = useCallback((x: number, y: number) => {
    setPixels((prev) => {
      const newPixels = prev.map((row) => [...row])
      // Toggle: if empty, fill with current color; if filled, clear it
      newPixels[y][x] = newPixels[y][x] === null ? pixelColor : null
      return newPixels
    })
  }, [pixelColor])

  const handleWidthChange = useCallback((newWidth: number) => {
    setWidth(newWidth)
    setPixels((prev) => {
      if (newWidth > width) {
        // Expand grid
        return prev.map((row) => [...row, ...Array(newWidth - width).fill(null)])
      } else {
        // Shrink grid
        return prev.map((row) => row.slice(0, newWidth))
      }
    })
  }, [width])

  const handleHeightChange = useCallback((newHeight: number) => {
    setHeight(newHeight)
    setPixels((prev) => {
      if (newHeight > height) {
        // Expand grid
        return [
          ...prev,
          ...Array(newHeight - height)
            .fill(null)
            .map(() => Array(width).fill(null)),
        ]
      } else {
        // Shrink grid
        return prev.slice(0, newHeight)
      }
    })
  }, [height, width])

  const handleToggleBorder = useCallback(() => {
    setPixelBorder(!pixelBorder)
  }, [pixelBorder])
    

  const handleReset = useCallback(() => {
    setPixels(Array(height)
      .fill(null)
      .map(() => Array(width).fill(null)))
  }, [height, width])

  return (
    <div className="min-h-svh bg-gray-50 p-6 dark:bg-gray-950">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Pixelator</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">Create beautiful pixel art on an adjustable grid</p>
        </div>

        {/* Main Layout */}
        <div className="flex flex-col gap-6 lg:flex-row">
          {/* Canvas */}
          <div className="flex flex-1 flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-white p-8 dark:border-gray-700 dark:bg-gray-900">
            <PixelGrid
              width={width}
              height={height}
              pixels={pixels}
              backgroundColor={backgroundColor}
              onPixelClick={handlePixelClick}
              pixelBorder={pixelBorder}
            />
          </div>

          {/* Controls Sidebar */}
          <div className="w-full lg:w-80">
            <GridControls
              width={width}
              height={height}
              pixelColor={pixelColor}
              backgroundColor={backgroundColor}
              onWidthChange={handleWidthChange}
              onHeightChange={handleHeightChange}
              onPixelColorChange={setPixelColor}
              onBackgroundColorChange={setBackgroundColor}
              onToggleBorder={handleToggleBorder}
              onReset={handleReset}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
