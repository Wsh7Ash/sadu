import { PatternConfig, PatternResult } from './types';
import { AlBurdaPattern } from './patterns/al-burda';
import { AlSaduPattern } from './patterns/al-sadu';
import { AlHashemiPattern } from './patterns/al-hashemi';
import { AlMurabbaPattern } from './patterns/al-murabba';

export class SaduGenerator {
  private patterns: Map<string, any>;

  constructor() {
    this.patterns = new Map([
      ['al-burda', AlBurdaPattern],
      ['al-sadu', AlSaduPattern],
      ['al-hashemi', AlHashemiPattern],
      ['al-murabba', AlMurabbaPattern],
    ]);
  }

  generate(config: PatternConfig): PatternResult {
    const PatternClass = this.patterns.get(config.style);
    if (!PatternClass) {
      throw new Error(`Unknown pattern style: ${config.style}`);
    }

    const pattern = new PatternClass(config);
    return pattern.render();
  }

  export(result: PatternResult, format: 'svg' | 'png' | 'weave'): string {
    if (format === 'svg') {
      return result.svg;
    }
    // PNG and weave export would be implemented here
    return result.svg;
  }
}
