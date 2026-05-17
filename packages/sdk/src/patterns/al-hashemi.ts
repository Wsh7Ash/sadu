import { PatternConfig, PatternResult } from '../types';

export class AlHashemiPattern {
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

    // Star pattern
    const starSize = 50 * scale;
    const cols = Math.ceil(width / starSize);
    const rows = Math.ceil(height / starSize);

    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const x = i * starSize + starSize / 2;
        const y = j * starSize + starSize / 2;
        const colorIndex = (i + j) % colors.length;
        
        this.drawStar(ctx, x, y, 8, starSize / 2, starSize / 4, colors[colorIndex]);
      }
    }

    return {
      canvas,
      svg: this.generateSVG(colors, width, height),
      metadata: {
        style: 'al-hashemi',
        colors,
        dimensions: { width, height },
      },
    };
  }

  private drawStar(
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    spikes: number,
    outerRadius: number,
    innerRadius: number,
    color: string
  ) {
    let rot = Math.PI / 2 * 3;
    let x = cx;
    let y = cy;
    const step = Math.PI / spikes;

    ctx.beginPath();
    ctx.moveTo(cx, cy - outerRadius);
    
    for (let i = 0; i < spikes; i++) {
      x = cx + Math.cos(rot) * outerRadius;
      y = cy + Math.sin(rot) * outerRadius;
      ctx.lineTo(x, y);
      rot += step;

      x = cx + Math.cos(rot) * innerRadius;
      y = cy + Math.sin(rot) * innerRadius;
      ctx.lineTo(x, y);
      rot += step;
    }

    ctx.lineTo(cx, cy - outerRadius);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  private generateSVG(colors: string[], width: number, height: number): string {
    return `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="${colors[0]}"/>
      <defs>
        <pattern id="star" width="50" height="50" patternUnits="userSpaceOnUse">
          <polygon points="25,5 30,20 45,20 33,30 38,45 25,35 12,45 17,30 5,20 20,20" fill="${colors[1]}"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#star)"/>
    </svg>`;
  }
}
