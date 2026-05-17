import { PatternConfig, PatternResult } from '../types';

export class AlBurdaPattern {
  constructor(private config: PatternConfig) {}

  render(): PatternResult {
    const canvas = document.createElement('canvas');
    canvas.width = this.config.width;
    canvas.height = this.config.height;
    const ctx = canvas.getContext('2d')!;

    const { colors, width, height } = this.config;
    const scale = this.config.scale || 1;
    const complexity = this.config.complexity || 5;

    // Background
    ctx.fillStyle = colors[0];
    ctx.fillRect(0, 0, width, height);

    // Generate diamond pattern
    const diamondSize = 40 * scale;
    const cols = Math.ceil(width / diamondSize);
    const rows = Math.ceil(height / diamondSize);

    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const x = i * diamondSize;
        const y = j * diamondSize;
        const colorIndex = (i + j) % colors.length;
        
        ctx.fillStyle = colors[colorIndex];
        ctx.beginPath();
        ctx.moveTo(x + diamondSize / 2, y);
        ctx.lineTo(x + diamondSize, y + diamondSize / 2);
        ctx.lineTo(x + diamondSize / 2, y + diamondSize);
        ctx.lineTo(x, y + diamondSize / 2);
        ctx.closePath();
        ctx.fill();
      }
    }

    // Add decorative elements
    ctx.strokeStyle = colors[1];
    ctx.lineWidth = 2;
    for (let i = 0; i < complexity; i++) {
      ctx.beginPath();
      ctx.moveTo(0, (height / complexity) * i);
      ctx.lineTo(width, (height / complexity) * i);
      ctx.stroke();
    }

    return {
      canvas,
      svg: this.generateSVG(colors, width, height),
      metadata: {
        style: 'al-burda',
        colors,
        dimensions: { width, height },
      },
    };
  }

  private generateSVG(colors: string[], width: number, height: number): string {
    return `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="${colors[0]}"/>
      <pattern id="diamond" width="40" height="40" patternUnits="userSpaceOnUse">
        <polygon points="20,0 40,20 20,40 0,20" fill="${colors[1]}"/>
      </pattern>
      <rect width="100%" height="100%" fill="url(#diamond)"/>
    </svg>`;
  }
}
