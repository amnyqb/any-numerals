**English** · [العربية](https://github.com/amnyqb/any-numerals/blob/main/docs/README.ar.md) · [فارسی](https://github.com/amnyqb/any-numerals/blob/main/docs/README.fa.md) · [اردو](https://github.com/amnyqb/any-numerals/blob/main/docs/README.ur.md) · [हिन्दी](https://github.com/amnyqb/any-numerals/blob/main/docs/README.hi.md) · [বাংলা](https://github.com/amnyqb/any-numerals/blob/main/docs/README.bn.md) · [中文](https://github.com/amnyqb/any-numerals/blob/main/docs/README.zh.md) · [日本語](https://github.com/amnyqb/any-numerals/blob/main/docs/README.ja.md) · [Español](https://github.com/amnyqb/any-numerals/blob/main/docs/README.es.md) · [Français](https://github.com/amnyqb/any-numerals/blob/main/docs/README.fr.md) · [Português](https://github.com/amnyqb/any-numerals/blob/main/docs/README.pt.md) · [Русский](https://github.com/amnyqb/any-numerals/blob/main/docs/README.ru.md) · [Bahasa Indonesia](https://github.com/amnyqb/any-numerals/blob/main/docs/README.id.md)

# any-numerals

**Write numbers in your own script. No keyboard switching.**

Many people have to change keyboard language just to enter a phone number or a PIN code. Add one attribute to a field and they no longer need to. 2.4 KB compressed, no dependencies, runs entirely in the browser and sends nothing anywhere.

**68 digit sets, and words in 97 languages and variants.** [See the list](#supported-scripts-and-languages).

**Free for everyone.** Use it, change it and share it, even commercially, under the [MIT licence](LICENSE). [Try the demo](demo.html): download it and open it in a browser.

| Typed | Sent |
|---|---|
| ٠٩١٢٣٤٥٦٧٨٩ | 09123456789 |
| ५६००३४ | 560034 |
| 二〇二六 | 2026 |

## Quick start

```html
<script src="https://cdn.jsdelivr.net/npm/any-numerals@1/numerals.min.js"></script>

<input type="tel" name="phone" data-numerals>
```

That is all. Fields keep showing what the user typed (١٢٣, १२३, 百二十三). Your form and scripts receive the translated value (`123`). Optionally, the number appears below the field with thousand separators and in words, in 97 languages and regional variants.

## What it looks like

**Phone in Arabic digits, PIN code in Hindi digits.** The form still sends 0-9:

![A phone field containing Arabic digits and a PIN field containing Hindi digits, with the 0-9 digits the form sends shown under each](https://raw.githubusercontent.com/amnyqb/any-numerals/main/docs/images/phone-and-pin.png)

**Optional: the number in words**, below the field:

![A field containing Farsi digits; below it 1,234,567 written in English, Arabic, Farsi, Hindi, Chinese and Japanese](https://raw.githubusercontent.com/amnyqb/any-numerals/main/docs/images/number-in-words.png)

<details>
<summary>On a phone screen</summary>

<img src="https://raw.githubusercontent.com/amnyqb/any-numerals/main/docs/images/on-a-phone.png" width="390" alt="The demo page on a phone, with Farsi, kanji and Japanese numbers typed into the fields">

</details>

## Supported scripts and languages

**Type** in any of the 68 digit sets in Unicode 15.1, plus Chinese and Japanese numbers and, if switched on, Roman numerals. **Show** the number in words in 97 languages and regional variants.

<details>
<summary>Scripts you can type in</summary>

| Digits | 1 2 3 |
|---|---|
| Western (0-9) | 123 |
| Arabic | ١٢٣ |
| Farsi and Urdu | ۱۲۳ |
| Hindi, Marathi and Nepali (Devanagari) | १२३ |
| Bengali and Assamese | ১২৩ |
| Punjabi (Gurmukhi) | ੧੨੩ |
| Gujarati | ૧૨૩ |
| Odia | ୧୨୩ |
| Tamil | ௧௨௩ |
| Telugu | ౧౨౩ |
| Kannada | ೧೨೩ |
| Malayalam | ൧൨൩ |
| Thai | ๑๒๓ |
| Lao | ໑໒໓ |
| Tibetan | ༡༢༣ |
| Burmese | ၁၂၃ |
| Khmer | ១២៣ |
| Chinese and Japanese | 一二三, 百二十三, 3万5千 |
| Roman (`data-numerals="roman"`) | XIV |

**Also:** N'Ko, Sinhala Lith, Myanmar Shan, Mongolian, Limbu, New Tai Lue, Tai Tham Hora, Tai Tham Tham, Balinese, Sundanese, Lepcha, Ol Chiki, Vai, Saurashtra, Kayah Li, Javanese, Myanmar Tai Laing, Cham, Meetei Mayek, Osmanya, Hanifi Rohingya, Brahmi, Sora Sompeng, Chakma, Sharada, Khudawadi, Newa, Tirhuta, Modi, Takri, Ahom, Warang Citi, Dives Akuru, Bhaiksuki, Masaram Gondi, Gunjala Gondi, Kawi, Mro, Tangsa, Pahawh Hmong, Nyiakeng Puachue Hmong, Wancho, Nag Mundari, Adlam.

**Styled digits:** full-width １２３, segmented and five mathematical styles.

Very new or rare scripts depend on the version of the visitor's browser.

</details>

<details>
<summary>Languages for numbers in words (optional file)</summary>

Afrikaans `af`, Akan `ak`, Albanian `sq`, Amharic `am`, Arabic `ar`, Armenian `hy`, Azerbaijani `az`, Bashkir `ba`, Belarusian `be`, Bengali `bn`, Bosnian `bs`, Bulgarian `bg`, Burmese `my`, Cantonese (Simplified) `yue-Hans`, Cantonese (Traditional) `yue`, Catalan `ca`, Chakma `ccp`, Cherokee `chr`, Chinese (Simplified) `zh`, Chinese (Traditional) `zh-Hant`, Chuvash `cv`, Croatian `hr`, Czech `cs`, Danish `da`, Dari `fa-AF`, Dutch `nl`, English `en`, English (India) `en-IN`, Esperanto `eo`, Estonian `et`, Ewe `ee`, Faroese `fo`, Farsi (Persian) `fa`, Filipino `fil`, Finnish `fi`, French `fr`, French (Belgium) `fr-BE`, French (Switzerland) `fr-CH`, Fula `ff`, Georgian `ka`, German `de`, German (Switzerland) `de-CH`, Greek `el`, Gujarati `gu`, Hebrew `he`, Hindi `hi`, Hungarian `hu`, Icelandic `is`, Indonesian `id`, Irish `ga`, Italian `it`, Japanese `ja`, Kalaallisut `kl`, Kannada `kn`, Kazakh `kk`, Khmer `km`, Korean `ko`, Kyrgyz `ky`, Lao `lo`, Latvian `lv`, Lithuanian `lt`, Luxembourgish `lb`, Macedonian `mk`, Malay `ms`, Malayalam `ml`, Maltese `mt`, Marathi `mr`, Nepali `ne`, Northern Luri `lrc`, Northern Sami `se`, Norwegian `no`, Norwegian (Nynorsk) `nn`, Odia `or`, Polish `pl`, Portuguese `pt`, Portuguese (Portugal) `pt-PT`, Punjabi `pa`, Quechua `qu`, Romanian `ro`, Russian `ru`, Serbian `sr`, Serbian (Latin) `sr-Latn`, Slovak `sk`, Slovenian `sl`, Spanish `es`, Sundanese `su`, Swahili `sw`, Swedish `sv`, Tamil `ta`, Telugu `te`, Thai `th`, Turkish `tr`, Ukrainian `uk`, Urdu `ur`, Venetian `vec`, Vietnamese `vi`, Welsh `cy`.

</details>

## Install

Use the link above, copy `numerals.min.js` into your site, or install it:

```bash
npm install any-numerals
```

```bash
pnpm add any-numerals
```

```bash
yarn add any-numerals
```

```bash
bun add any-numerals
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
- **Some digits look alike but differ.** Hindi १ is 1, while Arabic ٩ is 9; Hindi ० is 0, while Arabic ٥ is 5. Each is a separate character, so the library never confuses them, even when the eye does.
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

Run `npm test`. Corrections from native speakers are especially welcome: [open an issue](https://github.com/amnyqb/any-numerals/issues).

## Licence

- **Code:** [MIT](LICENSE). Free to use, change, share and sell; just keep the licence notice.
- **Number-spelling data** in `numerals-words.js`: [Unicode-3.0](LICENSE-unicode.txt), also free. If you use only `numerals.js`, it does not apply.
