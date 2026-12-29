import type { NumeralsCore } from './index.d.mts';

export interface NumeralsWithWords extends NumeralsCore {
  /** The number in words, or null if the number or language is not supported. */
  toWords(decimal: string | number, lang: string): string | null;
  /** Local digits with thousand separators. */
  toLocalDigits(decimal: string | number, lang: string): string;
  /** 1 to 3999, otherwise null. */
  toRoman(decimal: string | number): string | null;
  languages: string[];
}

declare const Numerals: NumeralsWithWords;
export default Numerals;
