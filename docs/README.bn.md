[English](../README.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [اردو](README.ur.md) · [हिन्दी](README.hi.md) · **বাংলা** · [中文](README.zh.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Bahasa Indonesia](README.id.md)

# any-numerals

**নিজের লিপিতে সংখ্যা লিখুন, কীবোর্ডের ভাষা না বদলে।**

শুধু ফোন নম্বর বা পিন কোড লিখতে অনেককে কীবোর্ডের ভাষা বদলাতে হয়। ফিল্ডে একটি অ্যাট্রিবিউট যোগ করলেই আর তা দরকার হয় না। লাইব্রেরিটির সংকুচিত আকার ২.৪ কিলোবাইট, এটি অন্য কোনো লাইব্রেরির ওপর নির্ভর করে না এবং পুরোপুরি ব্রাউজারেই চলে।

**সবার জন্য বিনামূল্যে: ব্যবহার করুন, বদলান ও শেয়ার করুন, বাণিজ্যিক কাজেও।** ([MIT](../LICENSE))

| যা লেখা হয় | যা পাঠানো হয় |
|---|---|
| ٠٩١٢٣٤٥٦٧٨٩ | 09123456789 |
| ۰۹۱۲۳۴۵۶۷۸۹ | 09123456789 |
| ५६००३४ | 560034 |
| 二〇二六 | 2026 |

## দ্রুত শুরু

```html
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals.min.js"></script>

<input type="tel" name="phone" data-numerals>
```

এটুকুই। ব্যবহারকারী যা লেখেন ফিল্ডে তা-ই থাকে, আর ফর্ম 0-9 অঙ্ক পাঠায়।

## ফোন নম্বর ও পিন কোড

```html
<input type="tel" name="phone" data-numerals>
<input type="text" name="pin" maxlength="6" pattern="[0-9]{6}" data-numerals>
```

![ফোন নম্বর ও পিন কোড](images/phone-and-pin.png)

## সংখ্যা কথায় দেখানো

ফিল্ডের নিচে সংখ্যাটি কমাসহ এবং কথায় দেখানো হয়।

```html
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals.min.js"></script>
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals-words.js"></script>

<input type="text" name="amount" data-numerals data-numerals-show>
```

![সংখ্যা কথায় দেখানো](images/number-in-words.png)

## জেনে রাখুন

- `input.value`-তে মূল লেখাই থাকে। রূপান্তরিত মান পেতে `Numerals.read(input)` ব্যবহার করুন।
- গোপন পিনে `data-numerals-show` দেবেন না, কারণ এতে সংখ্যাটি পর্দায় দেখা যাবে।
- `type="number"` ব্যবহার করবেন না; ব্রাউজার বাংলা অঙ্ক গ্রহণ না-ও করতে পারে।
- অচেনা লেখা যেমন আছে তেমনই পাঠানো হয়, তাই সার্ভারে মান যাচাই করুন।

## লাইসেন্স

কোড: MIT। সংখ্যা কথায় লেখার ডেটা: Unicode-3.0। দুটিই বিনামূল্যে।

[সম্পূর্ণ নির্দেশিকা (ইংরেজিতে)](../README.md)

*এই পাতাটি AI দিয়ে অনুবাদ করা। বাংলাভাষীদের সংশোধন স্বাগত।* [GitHub Issues](https://github.com/amnyqb/any-numerals/issues)
