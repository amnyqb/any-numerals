[English](../README.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · **اردو** · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Bahasa Indonesia](README.id.md)

# any-numerals

<div dir="rtl">

**اپنے رسم الخط میں نمبر لکھیں، کی بورڈ کی زبان بدلے بغیر۔**

بہت سے لوگوں کو صرف فون نمبر یا PIN کوڈ لکھنے کے لیے کی بورڈ کی زبان بدلنی پڑتی ہے۔ فیلڈ میں ایک ایٹریبیوٹ شامل کریں اور اس کی ضرورت نہیں رہے گی۔ لائبریری کا کمپریسڈ حجم 2.4 کلوبائٹ ہے، یہ کسی دوسری لائبریری پر منحصر نہیں، اور مکمل طور پر براؤزر میں چلتی ہے۔

**سب کے لیے مفت: اسے استعمال کریں، تبدیل کریں اور شیئر کریں، تجارتی مقاصد کے لیے بھی۔** ([MIT](../LICENSE))

</div>

<div dir="rtl">

| لکھا گیا | بھیجا گیا |
|---|---|
| ٠٩١٢٣٤٥٦٧٨٩ | 09123456789 |
| ۰۹۱۲۳۴۵۶۷۸۹ | 09123456789 |
| ११०००१ | 110001 |
| 二〇二六 | 2026 |

</div>

<div dir="rtl">

## فوری آغاز

</div>

```html
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals.min.js"></script>

<input type="tel" name="phone" data-numerals>
```

<div dir="rtl">

بس اتنا ہی۔ فیلڈ میں وہی نظر آتا ہے جو صارف نے لکھا، اور فارم 0-9 کے ہندسے بھیجتا ہے۔

</div>

<div dir="rtl">

## فون نمبر اور PIN کوڈ

</div>

```html
<input type="tel" name="phone" data-numerals>
<input type="text" name="pin" maxlength="6" pattern="[0-9]{6}" data-numerals>
```

![فون نمبر اور PIN کوڈ](images/phone-and-pin.png)

<div dir="rtl">

## نمبر کو الفاظ میں دکھانا

نمبر فیلڈ کے نیچے ہزار کے وقفوں کے ساتھ اور الفاظ میں ظاہر ہوتا ہے۔

</div>

```html
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals.min.js"></script>
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals-words.js"></script>

<input type="text" name="amount" data-numerals data-numerals-show>
```

![نمبر کو الفاظ میں دکھانا](images/number-in-words.png)

<div dir="rtl">

## اہم باتیں

- یاد رکھیں کہ `input.value` میں اصل متن ہی رہتا ہے۔ تبدیل شدہ قدر کے لیے `Numerals.read(input)` استعمال کریں۔
- خفیہ PIN پر `data-numerals-show` نہ لگائیں، کیونکہ اس سے نمبر اسکرین پر ظاہر ہو جائے گا۔
- <code dir="ltr">type="number"</code> استعمال نہ کریں؛ ہو سکتا ہے براؤزر اردو ہندسے قبول نہ کرے۔
- ناقابلِ شناخت متن جوں کا توں بھیجا جاتا ہے، اس لیے سرور پر قدروں کی جانچ کریں۔

</div>

<div dir="rtl">

## لائسنس

کوڈ: MIT۔ نمبروں کو الفاظ میں لکھنے کا ڈیٹا: Unicode-3.0۔ دونوں مفت ہیں۔

[مکمل رہنما (انگریزی میں)](../README.md)

*اس صفحے کا ترجمہ مصنوعی ذہانت سے کیا گیا ہے۔ اہلِ زبان کی تصحیحات کا خیرمقدم ہے۔* [GitHub Issues](https://github.com/amnyqb/any-numerals/issues)

</div>
