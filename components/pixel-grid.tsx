"use client"

import { useCallback } from "react"

interface PixelGridProps {
  width: number
  height: number
  pixels: (string | null)[][]
  backgroundColor: string
  pixelBorder: boolean
  onPixelClick: (x: number, y: number) => void
}

export function PixelGrid({
  width,
  height,
  pixels,
  backgroundColor,
  pixelBorder,
  onPixelClick,
}: PixelGridProps) {
  const pixelSize = Math.max(20, Math.min(40, 500 / Math.max(width, height)))

  const handlePixelClick = useCallback(
    (x: number, y: number) => {
      onPixelClick(x, y)
    },
    [onPixelClick]
  )

  return (
    <div
      className="inline-block border-2 border-gray-300 shadow-lg dark:border-gray-600"
      style={{
        backgroundColor,
        display: "grid",
        gridTemplateColumns: `repeat(${width}, ${pixelSize}px)`,
        gap: "1px",
        padding: "8px",
        borderRadius: "4px",
      }}
    >
      {Array.from({ length: height }).map((_, y) =>
        Array.from({ length: width }).map((_, x) => (
          <button
            key={`${x}-${y}`}
            onClick={() => handlePixelClick(x, y)}
            className={`transition-colors duration-75 hover:opacity-75 ${pixelBorder ? "border border-gray-400 dark:border-gray-500" : ""}`}
            style={{
              width: `${pixelSize}px`,
              height: `${pixelSize}px`,
              padding: 0,
              backgroundColor: pixels[y]?.[x] ?? "transparent",
              cursor: "pointer",
            }}
            aria-label={`Pixel ${x}, ${y}`}
          />
        ))
      )}
    </div>
  )
}
