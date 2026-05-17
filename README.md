# Sadu - Procedural Sadu Weaving Pattern SDK

## Overview

Sadu is an open-source procedural generation SDK for traditional Sadu weaving patterns. It generates authentic Sadu designs programmatically for use in textiles, digital art, and fashion design.

## Problem Statement

Sadu weaving is a UNESCO Intangible Cultural Heritage of the UAE and Kuwait. Traditional patterns are complex and time-consuming to design. Digital tools for Sadu pattern generation are non-existent or expensive.

## Solution

An open-source SDK that:
- Procedurally generates authentic Sadu patterns
- Supports traditional color palettes
- Exports to SVG, PNG, and weave files
- Includes pattern library and customization
- Preserves cultural heritage digitally
- Free for artisans and designers

## Tech Stack

### Core Library (TypeScript)
- **TypeScript** - Type-safe development
- **Canvas API** - Pattern rendering
- **SVG generation** - Vector export

### CLI Tool (Node.js)
- **Commander.js** - CLI framework
- **Sharp** - Image processing

### Web Demo (React)
- **React 18** with TypeScript
- **Canvas** - Interactive preview
- **TailwindCSS** - Styling

## Installation

### Library Usage

```bash
npm install @sadu/sdk
```

```typescript
import { SaduGenerator } from '@sadu/sdk';

const generator = new SaduGenerator();
const pattern = generator.generate({
  style: 'al-burda',
  colors: ['#8B4513', '#D2691E', '#F5DEB3'],
  width: 512,
  height: 512
});
```

### CLI Tool

```bash
npm install -g @sadu/cli
sadu generate --style al-burda --output pattern.svg
```

### Web Demo

```bash
cd web-demo
npm install
npm start
```

## Project Structure

```
sadu/
├── packages/
│   ├── sdk/
│   │   ├── src/
│   │   │   ├── generator.ts
│   │   │   ├── patterns/
│   │   │   │   ├── al-burda.ts
│   │   │   │   ├── al-sadu.ts
│   │   │   │   └── al-hashemi.ts
│   │   │   ├── colors.ts
│   │   │   └── export.ts
│   │   └── package.json
│   ├── cli/
│   │   ├── src/
│   │   │   └── index.ts
│   │   └── package.json
│   └── web-demo/
│       ├── src/
│       │   ├── App.tsx
│       │   ├── components/
│       │   │   ├── PatternCanvas.tsx
│       │   │   ├── Controls.tsx
│       │   │   └── ExportButton.tsx
│       │   └── lib/
│       │       └── sdk.ts
│       └── package.json
└── README.md
```

## Pattern Styles

### Al-Burda (البردة)
Traditional geometric pattern with diamond motifs. Common in UAE and Kuwait.

### Al-Sadu (السدو)
Classic Sadu pattern with alternating bands and zigzag elements.

### Al-Hashemi (الهاشمي)
Intricate pattern with star motifs, named after the Hashemi tribe.

### Al-Murabba (المربع)
Square-based pattern with interlocking geometric shapes.

## Color Palettes

### Traditional Earth Tones
- Deep Brown (#8B4513)
- Terracotta (#D2691E)
- Sand (#F5DEB3)
- Black (#1A1A1A)

### Modern Variations
- Indigo (#4B0082)
- Crimson (#DC143C)
- Gold (#FFD700)
- Teal (#008080)

## API Documentation

### Generate Pattern

```typescript
interface PatternConfig {
  style: 'al-burda' | 'al-sadu' | 'al-hashemi' | 'al-murabba';
  colors: string[];
  width: number;
  height: number;
  scale?: number;
  complexity?: number;
}

interface PatternResult {
  canvas: HTMLCanvasElement;
  svg: string;
  metadata: {
    style: string;
    colors: string[];
    dimensions: { width: number; height: number };
  };
}
```

### Export Options

```typescript
interface ExportOptions {
  format: 'svg' | 'png' | 'weave';
  filename?: string;
  dpi?: number;
}
```

## Contributing

### For Designers
- Add new traditional patterns
- Contribute color palettes
- Improve pattern authenticity
- Add cultural documentation

### For Developers
- Improve rendering performance
- Add export formats
- Create new pattern algorithms
- Improve CLI tool

### For Cultural Researchers
- Document pattern meanings
- Add historical context
- Validate cultural authenticity
- Translate documentation

## License

MIT License - See LICENSE file for details

## Cultural Significance

Sadu weaving is a traditional Bedouin craft practiced by women in the UAE and Kuwait. Patterns often tell stories of tribal identity, desert life, and natural elements. This SDK aims to preserve this heritage digitally while enabling modern applications.

## Target Users

- Textile designers
- Fashion designers
- Digital artists
- Cultural heritage organizations
- Artisans and weavers
- Educational institutions

## Roadmap

- [ ] Support for more traditional patterns
- [ ] 3D texture generation
- [ ] Integration with design tools (Figma, Adobe)
- [ ] Mobile app for on-the-go design
- [ ] Community pattern gallery
- [ ] Educational tutorials

## Performance

- **Pattern Generation**: < 100ms for 512x512
- **SVG Export**: < 50ms
- **PNG Export**: < 200ms
- **Memory Usage**: < 50MB

## Contact

- GitHub: https://github.com/Wsh7Ash/sadu
- Issues: https://github.com/Wsh7Ash/sadu/issues

## Acknowledgments

- UNESCO Intangible Cultural Heritage
- UAE Ministry of Culture
- Kuwait National Council for Culture, Arts and Letters
- Sadu weavers community
- Traditional craft researchers
