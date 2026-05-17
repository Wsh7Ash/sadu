export interface PatternConfig {
  style: 'al-burda' | 'al-sadu' | 'al-hashemi' | 'al-murabba';
  colors: string[];
  width: number;
  height: number;
  scale?: number;
  complexity?: number;
}

export interface PatternResult {
  canvas: HTMLCanvasElement;
  svg: string;
  metadata: {
    style: string;
    colors: string[];
    dimensions: { width: number; height: number };
  };
}

export interface ExportOptions {
  format: 'svg' | 'png' | 'weave';
  filename?: string;
  dpi?: number;
}
