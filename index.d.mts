/** `roman`: also accept Roman numerals. `lang`: "zh" or "ja", for numbers such as 二百五 that differ. */
export interface Options { roman?: boolean; lang?: string }
/** An `<input>` or `<textarea>` element. */
export interface Field { value: string; readonly dataset: object; closest(selectors: string): unknown }

export interface NumeralsCore {
  /** Any script to 0-9. Leading zeros are kept; unrecognised text comes back unchanged. */
  translate(text: string, options?: Options): string;
  /** The number, or NaN. */
  toNumber(text: string, options?: Options): number;
  /** Exact decimal string such as "-1234.5", or null. */
  toDecimal(text: string, options?: Options): string | null;
  normalizeDigits(text: string): string;
  romanToNumber(text: string): number | null;
  /** Translated value of a form field. */
  read(field: Field): string;
  readNumber(field: Field): number;
  readDecimal(field: Field): string | null;
}

declare const Numerals: NumeralsCore;
export default Numerals;
