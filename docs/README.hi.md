[English](../README.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [اردو](README.ur.md) · **हिन्दी** · [বাংলা](README.bn.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Bahasa Indonesia](README.id.md)

# any-numerals

**अपनी लिपि में संख्याएँ लिखें, कीबोर्ड की भाषा बदले बिना।**

बहुत से लोगों को सिर्फ़ फ़ोन नंबर या पिन कोड भरने के लिए कीबोर्ड की भाषा बदलनी पड़ती है। फ़ील्ड में एक एट्रिब्यूट जोड़ दें, फिर इसकी ज़रूरत नहीं रहती। लाइब्रेरी का कंप्रेस्ड आकार 2.4 KB है, यह किसी दूसरी लाइब्रेरी पर निर्भर नहीं है और पूरी तरह ब्राउज़र में चलती है।

**सबके लिए मुफ़्त: इसे इस्तेमाल करें, बदलें और साझा करें, व्यावसायिक काम के लिए भी।** ([MIT](../LICENSE))

| लिखा गया | भेजा गया |
|---|---|
| ٠٩١٢٣٤٥٦٧٨٩ | 09123456789 |
| ۰۹۱۲۳۴۵۶۷۸۹ | 09123456789 |
| ५६००३४ | 560034 |
| 二〇二六 | 2026 |

## तुरंत शुरू करें

```html
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals.min.js"></script>

<input type="tel" name="phone" data-numerals>
```

बस इतना ही। फ़ील्ड में वही दिखता है जो उपयोगकर्ता ने लिखा, और फ़ॉर्म 0-9 अंक भेजता है।

## फ़ोन नंबर और पिन कोड

```html
<input type="tel" name="phone" data-numerals>
<input type="text" name="pin" maxlength="6" pattern="[0-9]{6}" data-numerals>
```

![फ़ोन नंबर और पिन कोड](images/phone-and-pin.png)

## संख्या को शब्दों में दिखाना

संख्या फ़ील्ड के नीचे अल्पविराम के साथ और शब्दों में दिखती है।

```html
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals.min.js"></script>
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals-words.js"></script>

<input type="text" name="amount" data-numerals data-numerals-show>
```

![संख्या को शब्दों में दिखाना](images/number-in-words.png)

## ध्यान रखें

- `input.value` में मूल पाठ ही रहता है। बदला हुआ मान पाने के लिए `Numerals.read(input)` का उपयोग करें।
- गुप्त पिन पर `data-numerals-show` न लगाएँ, क्योंकि इससे संख्या स्क्रीन पर दिख जाएगी।
- `type="number"` का उपयोग न करें; ब्राउज़र देवनागरी अंक अस्वीकार कर सकता है।
- जो पाठ पहचाना न जाए वह जैसा है वैसा ही भेजा जाता है, इसलिए सर्वर पर मान जाँचें।

## लाइसेंस

कोड: MIT. संख्याओं को शब्दों में लिखने का डेटा: Unicode-3.0. दोनों मुफ़्त हैं।

[पूरी मार्गदर्शिका (अंग्रेज़ी में)](../README.md)

*इस पेज का अनुवाद AI से किया गया है। हिन्दी भाषियों के सुधारों का स्वागत है।* [GitHub Issues](https://github.com/amnyqb/any-numerals/issues)
