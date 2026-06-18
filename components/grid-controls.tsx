"use client"

import { Button } from "@/components/ui/button"

interface GridControlsProps {
  width: number
  height: number
  pixelColor: string
  backgroundColor: string
  onWidthChange: (width: number) => void
  onHeightChange: (height: number) => void
  onPixelColorChange: (color: string) => void
  onBackgroundColorChange: (color: string) => void
  onToggleBorder: () => void
  onReset: () => void
}

export function GridControls({
  width,
  height,
  pixelColor,
  backgroundColor,
  onWidthChange,
  onHeightChange,
  onPixelColorChange,
  onBackgroundColorChange,
  onToggleBorder,
  onReset,
}: GridControlsProps) {
  return (
    <div className="flex flex-col gap-6 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-900">
      <div>
        <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
          Controls
        </h2>
      </div>

      {/* Color Pickers */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <label
            htmlFor="pixel-color"
            className="w-32 font-medium text-gray-700 dark:text-gray-300"
          >
            Pixel:
          </label>
          <div className="flex items-center gap-2">
            <input
              id="pixel-color"
              type="color"
              value={pixelColor}
              onChange={(e) => onPixelColorChange(e.target.value)}
              className="h-10 w-16 cursor-pointer"
            />
            <span className="font-mono text-sm text-gray-600 dark:text-gray-400">
              {pixelColor}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <label
            htmlFor="bg-color"
            className="w-32 font-medium text-gray-700 dark:text-gray-300"
          >
            Background:
          </label>
          <div className="flex items-center gap-2">
            <input
              id="bg-color"
              type="color"
              value={backgroundColor}
              onChange={(e) => onBackgroundColorChange(e.target.value)}
              className="h-10 w-16 cursor-pointer"
            />
            <span className="font-mono text-sm text-gray-600 dark:text-gray-400">
              {backgroundColor}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button onClick={onToggleBorder} variant="outline" className="w-full">
            Toggle Border
          </Button>
        </div>
      </div>

      {/* Grid Size Controls */}
      <div className="flex flex-col gap-3 border-t border-gray-200 pt-4 dark:border-gray-700">
        <h3 className="font-medium text-gray-900 dark:text-white">Grid Size</h3>
        <div className="flex items-center gap-3">
          <label
            htmlFor="width"
            className="w-16 font-medium text-gray-700 dark:text-gray-300"
          >
            Width:
          </label>
          <input
            id="width"
            type="number"
            min="8"
            max="64"
            value={width}
            onChange={(e) =>
              onWidthChange(Math.max(8, Math.min(64, Number(e.target.value))))
            }
            className="w-20 rounded border border-gray-300 bg-white px-2 py-1 text-gray-900 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
          />
          <span className="text-sm text-gray-600 dark:text-gray-400">
            pixels
          </span>
        </div>

        <div className="flex items-center gap-3">
          <label
            htmlFor="height"
            className="w-16 font-medium text-gray-700 dark:text-gray-300"
          >
            Height:
          </label>
          <input
            id="height"
            type="number"
            min="8"
            max="64"
            value={height}
            onChange={(e) =>
              onHeightChange(Math.max(8, Math.min(64, Number(e.target.value))))
            }
            className="w-20 rounded border border-gray-300 bg-white px-2 py-1 text-gray-900 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
          />
          <span className="text-sm text-gray-600 dark:text-gray-400">
            pixels
          </span>
        </div>

        <div className="text-sm text-gray-600 dark:text-gray-400">
          Grid: {width} × {height}
        </div>
      </div>

      {/* Reset Button */}
      <div className="border-t border-gray-200 pt-4 dark:border-gray-700">
        <Button onClick={onReset} variant="destructive" className="w-full">
          Reset Grid
        </Button>
      </div>
    </div>
  )
}
