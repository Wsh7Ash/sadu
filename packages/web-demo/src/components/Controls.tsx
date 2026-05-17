import { Settings } from 'lucide-react'

interface Props {
  config: any
  setConfig: (config: any) => void
  onGenerate: () => void
}

export default function Controls({ config, setConfig, onGenerate }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center space-x-2 mb-4">
        <Settings className="w-5 h-5 text-amber-600" />
        <h2 className="text-lg font-semibold">Pattern Settings</h2>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Pattern Style</label>
          <select
            value={config.style}
            onChange={(e) => setConfig({ ...config, style: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
          >
            <option value="al-burda">Al-Burda (البردة)</option>
            <option value="al-sadu">Al-Sadu (السدو)</option>
            <option value="al-hashemi">Al-Hashemi (الهاشمي)</option>
            <option value="al-murabba">Al-Murabba (المربع)</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Color Palette</label>
          <select
            value={config.colors === config.colors ? 'traditional' : 'modern'}
            onChange={(e) => {
              const colors = e.target.value === 'traditional' ? 
                ['#8B4513', '#D2691E', '#F5DEB3', '#1A1A1A'] : 
                ['#4B0082', '#DC143C', '#FFD700', '#008080']
              setConfig({ ...config, colors })
            }}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
          >
            <option value="traditional">Traditional Earth Tones</option>
            <option value="modern">Modern Variations</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Scale: {config.scale}</label>
          <input
            type="range"
            min="0.5"
            max="2"
            step="0.1"
            value={config.scale}
            onChange={(e) => setConfig({ ...config, scale: parseFloat(e.target.value) })}
            className="w-full"
          />
        </div>

        <button
          onClick={onGenerate}
          className="w-full px-4 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors font-semibold"
        >
          Generate Pattern
        </button>
      </div>
    </div>
  )
}
