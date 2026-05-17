import { Download } from 'lucide-react'

interface Props {
  onExport: (format: 'svg' | 'png') => void
}

export default function ExportButton({ onExport }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-lg font-semibold mb-4">Export Pattern</h2>
      <div className="space-y-3">
        <button
          onClick={() => onExport('svg')}
          className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Download className="w-5 h-5" />
          <span>Export as SVG</span>
        </button>
        <button
          onClick={() => onExport('png')}
          className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          <Download className="w-5 h-5" />
          <span>Export as PNG</span>
        </button>
      </div>
    </div>
  )
}
