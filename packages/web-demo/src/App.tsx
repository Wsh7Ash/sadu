import { useState } from 'react'
import PatternCanvas from './components/PatternCanvas'
import Controls from './components/Controls'
import ExportButton from './components/ExportButton'
import { SaduGenerator, traditionalColors, modernColors } from '@sadu/sdk'
import { Palette } from 'lucide-react'

function App() {
  const [config, setConfig] = useState({
    style: 'al-burda' as const,
    colors: traditionalColors,
    width: 512,
    height: 512,
    scale: 1,
    complexity: 5
  })

  const [pattern, setPattern] = useState<any>(null)
  const generator = new SaduGenerator()

  const handleGenerate = () => {
    const result = generator.generate(config)
    setPattern(result)
  }

  const handleExport = (format: 'svg' | 'png') => {
    if (pattern) {
      const data = generator.export(pattern, format)
      const blob = new Blob([data], { type: format === 'svg' ? 'image/svg+xml' : 'image/png' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `sadu-${config.style}.${format}`
      a.click()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-amber-600 rounded-lg flex items-center justify-center">
              <Palette className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Sadu SDK</h1>
              <p className="text-sm text-gray-600">Procedural Sadu Weaving Pattern Generator</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="space-y-6">
            <Controls config={config} setConfig={setConfig} onGenerate={handleGenerate} />
            {pattern && <ExportButton onExport={handleExport} />}
          </div>

          <div className="lg:col-span-2">
            <PatternCanvas pattern={pattern} />
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
