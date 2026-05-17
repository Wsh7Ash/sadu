import { PatternConfig, PatternResult } from '../types';

export class AlMurabbaPattern {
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

    // Square interlocking pattern
    const squareSize = 40 * scale;
    const cols = Math.ceil(width / squareSize);
    const rows = Math.ceil(height / squareSize);

    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const x = i * squareSize;
        const y = j * squareSize;
        const colorIndex = (i + j) % colors.length;
        
        ctx.fillStyle = colors[colorIndex];
        ctx.fillRect(x + 5, y + 5, squareSize - 10, squareSize - 10);
        
        // Inner square
        ctx.fillStyle = colors[(colorIndex + 1) % colors.length];
        ctx.fillRect(x + 15, y + 15, squareSize - 30, squareSize - 30);
      }
    }

    return {
      canvas,
      svg: this.generateSVG(colors, width, height),
      metadata: {
        style: 'al-murabba',
        colors,
        dimensions: { width, height },
      },
    };
  }

  private generateSVG(colors: string[], width: number, height: number): string {
    return `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="${colors[0]}"/>
      <defs>
        <pattern id="square" width="40" height="40" patternUnits="userSpaceOnUse">
          <rect x="5" y="5" width="30" height="30" fill="${colors[1]}"/>
          <rect x="15" y="15" width="10" height="10" fill="${colors[0]}"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#square)"/>
    </svg>`;
  }
}
