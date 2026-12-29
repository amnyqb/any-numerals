/* numerals.js: text fields keep showing what the user typed (١٢٣, १२३, 百二十三)
 * while forms and scripts receive the translated value (123).
 *   <input type="text" data-numerals>          digits of any script + Chinese/Japanese numbers
 *   <input type="text" data-numerals="roman">  the same + Roman numerals
 *   Numerals.read(input)                       translated value, as a string
 */
(function (root) {
  'use strict';
  const DIGIT = /\p{Nd}/u;

  // Unicode stores every script's digits as consecutive 0-9 runs, so a digit's
  // value is its distance from the start of its run (mod 10). No lookup table.
  function digitValue(ch) {
    const cp = ch.codePointAt(0);
    let n = 0;
    while (DIGIT.test(String.fromCodePoint(cp - n - 1))) n++;
    return n % 10;
  }

  function normalizeDigits(text) {
    return String(text)
      .replace(/(?![0-9])\p{Nd}/gu, digitValue)
      .replace(/\u066B/g, '.')   // Arabic decimal separator
      .replace(/\u066C/g, ',')   // Arabic thousands separator
      .replace(/([0-9])\uFF0C(?=[0-9])/g, '$1,')   // full-width comma and point,
      .replace(/([0-9])\uFF0E(?=[0-9])/g, '$1.');  // as typed by Japanese/Chinese keyboards
  }

  // Returns 1-3999, or null if the text is not a well-formed Roman numeral.
  function romanToNumber(text) {
    const s = String(text).trim().normalize('NFKC').toUpperCase(); // NFKC: Ⅻ -> XII
    if (!s || !/^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/.test(s)) return null;
    const V = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
    let sum = 0;
    for (let i = 0; i < s.length; i++) sum += V[s[i]] < (V[s[i + 1]] || 0) ? -V[s[i]] : V[s[i]];
    return sum;
  }

  // Variant, financial and traditional characters -> one standard form.
  const HAN = {};
  '零〇 一壹壱弌 二贰貳弐兩两 三叁參叄参 四肆 五伍 六陆陸 七柒漆 八捌 九玖 十拾 百佰陌 千仟阡 万萬 億亿 兆 .点點'
    .split(' ').forEach(function (group) { for (const c of group) HAN[c] = group[0]; });
  const HAN_DIGITS = '零一二三四五六七八九';
  const BIG = [['兆', 10n ** 12n, 10n ** 4n], ['億', 10n ** 8n, 10n ** 8n], ['万', 10n ** 4n, 10n ** 4n]];
  const D = '[1-9一二三四五六七八九]', Z = '[0零]';
  const SECTION = new RegExp(`^(?:(${D}?)千)?(?:${Z}?(${D}?)百)?(?:${Z}?(${D}?)十)?(?:(${Z}?)(${D}))?$`);
  const digit = c => BigInt(HAN_DIGITS.includes(c) ? HAN_DIGITS.indexOf(c) : c);

  // A digit right after 百/千/万/億/兆 at the end means different things:
  // 二百五 is 250 in Chinese but 205 in Japanese. Without a language: null.
  function trailing(d, unit, lang, last) {
    if (lang === 'ja') return d;
    return lang === 'zh' && last ? d * unit / 10n : null;
  }

  // Up to 9999, e.g. 三千二百五. Returns a BigInt or null.
  function parseSection(s, lang, last) {
    if (/^(\d+|\d{1,3}(,\d{3})+)$/.test(s)) return BigInt(s.replace(/,/g, ''));
    const m = SECTION.exec(s);
    if (!s || !m) return null;
    const part = (d, unit) => d === undefined ? 0n : (d ? digit(d) : 1n) * unit;
    const sum = part(m[1], 1000n) + part(m[2], 100n) + part(m[3], 10n);
    if (m[5] === undefined) return sum;
    let ones = digit(m[5]);
    if (sum && m[3] === undefined && !m[4]) ones = trailing(ones, m[2] === undefined ? 1000n : 100n, lang, last);
    return ones === null ? null : sum + ones;
  }

  function parseHanInteger(s, lang, last) {
    for (const [ch, unit, limit] of BIG) {
      const i = s.lastIndexOf(ch);
      if (i < 0) continue;
      const left = parseHanInteger(s.slice(0, i), lang, false);
      const rest = s.slice(i + 1);
      if (!left || left >= limit) return null;
      let right = 0n;
      if (new RegExp(`^${D}$`).test(rest)) right = trailing(digit(rest), unit, lang, last);
      else if (rest) right = parseHanInteger(rest.replace(/^零/, ''), lang, last);
      return right === null || right >= unit ? null : left * unit + right;
    }
    return parseSection(s, lang, last);
  }

  // Chinese/Japanese number -> decimal string, or null. Handles digit-by-digit
  // (二〇二六), counted (二千二十六), mixed (3万5千, 1.5億) and decimal (三点一四).
  function hanToDecimal(text, options) {
    let s = normalizeDigits(text).trim()
      .replace(/廿/g, '二十').replace(/卅/g, '三十');
    s = Array.from(s, c => HAN[c] || c).join('');
    if (!/[零一二三四五六七八九十百千万億兆]/.test(s)) return null;

    // Digit by digit, keeping leading zeros and phone or date separators.
    if (/^[-+(]?[0-9零一二三四五六七八九][-0-9零一二三四五六七八九 ().]*$/.test(s)) {
      return s.replace(/[零一二三四五六七八九]/g, c => HAN_DIGITS.indexOf(c));
    }
    const lang = /^(zh|yue|cmn)\b/i.test((options && options.lang) || '') ? 'zh'
      : /^ja\b/i.test((options && options.lang) || '') ? 'ja' : '';
    const sign = s[0] === '-' ? '-' : '';
    s = s.slice(sign.length);

    const scaled = /^([^.]+)\.([0-9零一二三四五六七八九]+)([万億兆])$/.exec(s); // 1.5億
    const [whole, fraction, extra] = scaled ? [scaled[1], scaled[2]] : s.split('.');
    if (extra !== undefined) return null;
    const n = /^零$/.test(whole) ? 0n : parseHanInteger(whole, lang, fraction === undefined);
    if (n === null) return null;
    if (fraction === undefined) return sign + n;
    if (!/^[0-9零一二三四五六七八九]+$/.test(fraction)) return null;
    const f = Array.from(fraction, c => digit(c)).join('');
    if (!scaled) return sign + n + '.' + f;
    const zeros = { 万: 4, 億: 8, 兆: 12 }[scaled[3]];
    return f.length > zeros ? null : sign + BigInt(n + f.padEnd(zeros, '0'));
  }

  // Text -> text with the number translated. Leading zeros survive, so phone
  // numbers and codes are safe. Unrecognised text comes back unchanged.
  function translate(text, options) {
    const s = String(text).replace(/[\u200E\u200F\u061C]/g, '')
      .replace(/^(\s*)(?:负|負|マイナス|[\u2212\uFF0D])(?=[.\p{Nd}零〇一-龥])/u, '$1-');
    const han = hanToDecimal(s, options);
    if (han !== null) return han;
    const roman = options && options.roman ? romanToNumber(s) : null;
    if (roman !== null) return String(roman);
    return normalizeDigits(/^\s*-?[.\p{Nd}]/u.test(s) ? s : text);
  }

  // Text -> exact decimal string such as "-1234.5", or null. Commas count only as
  // thousands separators (1,234,567 or 12,34,567), so "1,5" is null, not 15.
  function toDecimal(text, options) {
    const s = translate(text, options).trim();
    return /^[+-]?(\d+|\d{1,3}(,\d{2,3})*,\d{3})?(\.\d+)?$/.test(s) && /\d/.test(s)
      ? s.replace(/[,+]/g, '').replace(/^(-?)0*(?=\d)/, '$1').replace(/^(-?)\./, '$10.') : null;
  }
  function toNumber(text, options) {
    const s = toDecimal(text, options);
    return s === null ? NaN : Number(s);
  }

  // Options for a field: Roman from its attribute, language from the nearest lang="".
  function optionsFor(el) {
    const scope = el.closest('[lang]');
    return { roman: el.dataset.numerals === 'roman', lang: scope ? scope.lang : '' };
  }
  const read = el => translate(el.value, optionsFor(el));
  const readNumber = el => toNumber(el.value, optionsFor(el));

  const readDecimal = el => toDecimal(el.value, optionsFor(el));

  root.Numerals = { normalizeDigits, romanToNumber, translate, toDecimal, toNumber, read, readDecimal, readNumber };
  if (typeof module === 'object' && module.exports) module.exports = root.Numerals;
  if (typeof document === 'undefined') return;

  // The browser would test pattern="[0-9]{6}" against the text shown and refuse
  // ١١٠٠٠١, so take the pattern over and test it against the translation.
  const FIELD = 'input[data-numerals]';
  function checkPattern(el) {
    if (el.pattern) {
      el.dataset.numeralsPattern = el.pattern;
      el.removeAttribute('pattern');
    }
    const pattern = el.dataset.numeralsPattern;
    if (!pattern) return;
    let ok = true;
    try { ok = el.value === '' || new RegExp('^(?:' + pattern + ')$', 'u').test(read(el)); }
    catch (e) { /* browsers ignore an invalid pattern too */ }
    el.setCustomValidity(ok ? '' : el.title || 'Please match the requested format.');
  }
  const checkAll = scope => scope.querySelectorAll(FIELD).forEach(checkPattern);
  for (const type of ['focusin', 'input', 'change']) {
    document.addEventListener(type, e => { if (e.target.matches && e.target.matches(FIELD)) checkPattern(e.target); }, true);
  }
  document.addEventListener('reset', e => setTimeout(() => checkAll(e.target)));
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => checkAll(document));
  else checkAll(document);

  // Runs for normal submits and for new FormData(form): swaps in translated
  // values without touching what the user sees.
  document.addEventListener('formdata', function (e) {
    const byName = new Map();
    for (const el of e.target.elements) {
      if (!el.name || !el.matches('input[data-numerals], textarea[data-numerals]')) continue;
      if (!byName.has(el.name)) byName.set(el.name, new Map());
      byName.get(el.name).set(el.value, read(el));
    }
    byName.forEach(function (translated, name) {
      const values = e.formData.getAll(name);
      e.formData.delete(name);
      for (const v of values) e.formData.append(name, translated.has(v) ? translated.get(v) : v);
    });
  }, true);
})(typeof globalThis !== 'undefined' ? globalThis : this);
