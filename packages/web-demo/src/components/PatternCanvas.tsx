import { useEffect, useRef } from 'react'

interface Props {
  pattern: any
}

export default function PatternCanvas({ pattern }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (pattern && canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d')
      if (ctx) {
        ctx.drawImage(pattern.canvas, 0, 0)
      }
    }
  }, [pattern])

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-lg font-semibold mb-4">Pattern Preview</h2>
      <div className="flex justify-center">
        <canvas
          ref={canvasRef}
          width={512}
          height={512}
          className="border border-gray-300 rounded-lg"
        />
      </div>
      {pattern && (
        <div className="mt-4 text-sm text-gray-600">
          <p><strong>Style:</strong> {pattern.metadata.style}</p>
          <p><strong>Dimensions:</strong> {pattern.metadata.dimensions.width} x {pattern.metadata.dimensions.height}</p>
        </div>
      )}
    </div>
  )
}
