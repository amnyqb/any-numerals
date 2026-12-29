// Run with: npm test
const assert = require('assert');
const N = require('./numerals.js');
require('./numerals-words.js');

const cases = [
  ['٠٩١٢', '0912'], ['۱۲۳۴', '1234'], ['१२३४', '1234'], ['১২৩', '123'], ['๑๒๓', '123'], ['１２３', '123'],
  ['११०००१', '110001'], ['٩٩٠٠٠٩', '990009'], // look alike, differ
  ['+۹۸۹۱۲', '+98912'], ['٣٫١٤', '3.14'], ['二〇二六', '2026'], ['二千二十六', '2026'], ['3万5千', '35000'],
  ['〇九〇-一二三四', '090-1234'], ['1.5億', '150000000'], ['负五', '-5'],
  ['二百五', '250', { lang: 'zh' }], ['二百五', '205', { lang: 'ja' }], ['二百五', '二百五'],
  ['XIV', '14', { roman: true }], ['XIV', 'XIV'], ['hello', 'hello'], ['一郎', '一郎'], ['', ''],
];
for (const [text, want, options] of cases) assert.strictEqual(N.translate(text, options), want, text);
assert.strictEqual(N.toNumber('١٬٢٣٤٫٥'), 1234.5);
assert.ok(Number.isNaN(N.toNumber('1,5')));
assert.strictEqual(N.toWords('3250', 'en'), 'three thousand two hundred fifty');
assert.strictEqual(N.toWords('3250', 'ar'), 'ثلاثة آلاف ومائتان وخمسون');
for (const lang of N.languages) assert.ok(N.toWords('-1234567.89', lang), lang);
assert.strictEqual(require('./package.json').version, require('./jsr.json').version);
console.log(`All tests passed: ${cases.length} translations, ${N.languages.length} languages.`);
