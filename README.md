# any-numerals

**Write numbers in your own script. No keyboard switching.**

Many people have to change keyboard language just to enter a phone number or a PIN code. Add one attribute to a field and they no longer need to. 2.4 KB compressed, no dependencies, runs entirely in the browser and sends nothing anywhere.

| Typed | Sent |
|---|---|
| ٠٩١٢٣٤٥٦٧٨٩ | 09123456789 |
| ११०००१ | 110001 |
| 二〇二六 | 2026 |

HTML text fields keep showing what the user typed (١٢٣, १२३, 百二十三). Your form and scripts receive the translated value (`123`). Optionally, the number appears below the field with thousand separators and in words, in 97 languages and regional variants.

## Install

Copy `numerals.min.js` into your site, or link to it:

```html
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals.min.js"></script>
```

With npm, straight from GitHub:

```bash
npm install github:amnyqb/any-numerals
```

```js
import Numerals from 'any-numerals';         // core
import Numerals from 'any-numerals/words';   // core + numbers in words (about 32 KB more, compressed)
```

## Use

```html
<script src="numerals.min.js"></script>

<!-- digits of any script, plus Chinese and Japanese numbers -->
<input type="text" name="amount" data-numerals>

<!-- the same, plus Roman numerals -->
<input type="text" name="chapter" data-numerals="roman">
```

### Phone numbers and PIN codes

```html
<input type="tel" name="phone" data-numerals>
<input type="text" name="pin" maxlength="6" pattern="[0-9]{6}" title="Six digits" data-numerals>
```

Leading zeros, `+`, spaces and hyphens are kept: ۰۹۱۲ is sent as `0912`. Do not add `data-numerals-show` to a secret PIN; it would display the number. This works on pages that include the script, not on other people's websites.

### Show the translation below the field

```html
<script src="numerals.js"></script>
<script src="numerals-words.js"></script>

<!-- English, Arabic, Farsi, Hindi, Chinese, Japanese and Roman; the rest one click away -->
<input type="text" name="amount" data-numerals data-numerals-show>

<!-- only the languages you choose -->
<input type="text" name="amount" data-numerals data-numerals-show="en ar fr">
```

Style it through `.numerals-panel` and `.numerals-number`; `demo.html` has ready CSS. In code:

```js
Numerals.toWords('3250', 'ar');              // "ثلاثة آلاف ومائتان وخمسون"
Numerals.toLocalDigits('1234567', 'hi');     // "१२,३४,५६७"
Numerals.languages;                          // every language code
```

### Reading the value

Normal form submits and `new FormData(form)` get translated values automatically. In your own code:

```js
Numerals.read(input);                          // translated text: "0912" (leading zeros kept)
Numerals.readNumber(input);                    // number, or NaN if it is not one
Numerals.toNumber('三千二百五十');               // 3250
Numerals.toNumber('二百五', { lang: 'zh' });     // 250
```

## Good to know

- **`input.value` is still the original text.** Use `Numerals.read(input)` instead.
- **Set `lang="zh"` or `lang="ja"`** on the field or page. 二百五 is 250 in Chinese but 205 in Japanese. Without a language it is left untranslated rather than guessed.
- **Unrecognised text is sent as typed**, so check values on the server.
- **兆 is read as 10^12** (Japan, Taiwan). Mainland China sometimes uses it for 10^6. 京 and larger units are not supported.
- **Words are the plain counting form**, from Unicode's CLDR 49.1 rules. Grammar that depends on the noun (gender, case) is not applied, so have a native speaker check before using them on cheques or contracts.
- **Very large or very precise numbers** (from 10^18, or sooner in some languages) appear in digits instead of words.
- **Keep `LICENSE-unicode.txt`** with `numerals-words.js`; Unicode's licence requires it.
- **Do not use `type="number"`.** Chromium leaves it empty when given Arabic digits. `pattern` is checked against the translation.
- **`inputmode="decimal"`** opens a digits-only phone keypad; leave it out where users type kanji or Roman numerals.
- **Commas are thousands separators only.** `1,234` is 1234; `1,5` is `NaN`.

## Tested (29 December 2026)

1. Logic, in Node: 94,095 Chinese and Japanese numbers written by two independent libraries (cn2an, kanjize), hand-written edge cases, all 680 Unicode decimal digits, and Roman 1 to 3999.
2. Words, against ICU (Unicode's own library), 2,079 numbers per language on the matching data version (CLDR 48): 85 of 87 identical. The other two are intended: Khmer uses its own digits for large numbers, and ICU misreads -2.25 in Korean. The shipped data is newer (49.1). Its ten additional languages (Bashkir, Bengali, Chuvash, Kannada, Malayalam, Marathi, Odia, Punjabi, Telugu, Urdu) had no reference to compare with.
3. Real pages, in Chromium: text stays as typed; the panel follows the input; `FormData` and a real form submit carry the translation; phone, postal PIN and secret PIN fields with format rules accept Arabic, Farsi, Hindi and kanji digits and still reject wrong lengths. Firefox and Safari were not tested.

## Contributing

Run `npm test`. Corrections from native speakers are especially welcome.

## Licence

Code: MIT (`LICENSE`). Number-spelling data in `numerals-words.js`: Unicode-3.0 (`LICENSE-unicode.txt`).
