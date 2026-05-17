import { PatternConfig, PatternResult } from '../types';

export class AlSaduPattern {
  constructor(private config: PatternConfig) {}

  render(): PatternResult {
    const canvas = document.createElement('canvas');
    canvas.width = this.config.width;
    canvas.height = this.config.height;
    const ctx = canvas.getContext('2d')!;

    const { colors, width, height } = this.config;
    const scale = this.config.scale || 1;

    // Background
    ctx.fillStyle = colors[0];
    ctx.fillRect(0, 0, width, height);

    // Zigzag pattern
    const bandHeight = 30 * scale;
    const bands = Math.ceil(height / bandHeight);

    for (let i = 0; i < bands; i++) {
      const y = i * bandHeight;
      const colorIndex = i % colors.length;
      
      ctx.fillStyle = colors[colorIndex];
      ctx.fillRect(0, y, width, bandHeight);

      // Zigzag
      ctx.strokeStyle = colors[(colorIndex + 1) % colors.length];
      ctx.lineWidth = 3;
      ctx.beginPath();
      
      for (let x = 0; x < width; x += 20) {
        const yOffset = (x % 40 === 0) ? 0 : 15;
        if (x === 0) {
          ctx.moveTo(x, y + yOffset);
        } else {
          ctx.lineTo(x, y + yOffset);
        }
      }
      ctx.stroke();
    }

    return {
      canvas,
      svg: this.generateSVG(colors, width, height),
      metadata: {
        style: 'al-sadu',
        colors,
        dimensions: { width, height },
      },
    };
  }

  private generateSVG(colors: string[], width: number, height: number): string {
    return `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="${colors[0]}"/>
      <defs>
        <pattern id="zigzag" width="40" height="30" patternUnits="userSpaceOnUse">
          <rect width="40" height="30" fill="${colors[1]}"/>
          <polyline points="0,15 20,0 40,15" stroke="${colors[0]}" stroke-width="3" fill="none"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#zigzag)"/>
    </svg>`;
  }
}
