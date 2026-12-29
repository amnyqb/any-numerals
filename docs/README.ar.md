[English](../README.md) · **العربية** · [فارسی](README.fa.md) · [اردو](README.ur.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Bahasa Indonesia](README.id.md)

# any-numerals

<div dir="rtl">

**اكتب الأرقام بخطّك، دون تبديل لغة لوحة المفاتيح.**

يضطر كثير من الناس إلى تغيير لغة لوحة المفاتيح لمجرد إدخال رقم هاتف أو رمز PIN. أضف خاصية واحدة إلى الحقل ولن يحتاجوا إلى ذلك. حجم المكتبة 2.4 كيلوبايت مضغوطة، ولا تعتمد على أي مكتبة أخرى، وتعمل بالكامل داخل المتصفح.

**مجانية للجميع: استخدمها وعدّلها وشاركها، حتى لأغراض تجارية.** ([MIT](../LICENSE))

</div>

<div dir="rtl">

| ما يُكتب | ما يُرسَل |
|---|---|
| ٠٩١٢٣٤٥٦٧٨٩ | 09123456789 |
| ۰۹۱۲۳۴۵۶۷۸۹ | 09123456789 |
| ५६००३४ | 560034 |
| 二〇二六 | 2026 |

</div>

<div dir="rtl">

## البدء السريع

</div>

```html
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals.min.js"></script>

<input type="tel" name="phone" data-numerals>
```

<div dir="rtl">

هذا كل شيء. يبقى الحقل كما كتبه المستخدم، ويُرسل النموذج الأرقام 0-9.

</div>

<div dir="rtl">

## أرقام الهاتف ورموز PIN

</div>

```html
<input type="tel" name="phone" data-numerals>
<input type="text" name="pin" maxlength="6" pattern="[0-9]{6}" data-numerals>
```

![أرقام الهاتف ورموز PIN](images/phone-and-pin.png)

<div dir="rtl">

## عرض الرقم بالكلمات

يظهر الرقم أسفل الحقل مع فواصل الآلاف وبالكلمات.

</div>

```html
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals.min.js"></script>
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals-words.js"></script>

<input type="text" name="amount" data-numerals data-numerals-show>
```

![عرض الرقم بالكلمات](images/number-in-words.png)

<div dir="rtl">

## معلومات مهمة

- تُعيد `input.value` النص الأصلي. استخدم `Numerals.read(input)` للحصول على القيمة المترجمة.
- لا تضف `data-numerals-show` إلى رمز PIN سري، لأنه سيُظهر الرقم على الشاشة.
- لا تستخدم <code dir="ltr">type="number"</code>، فقد يرفض المتصفح الأرقام العربية.
- النص غير المعروف يُرسَل كما هو، لذا تحقّق من القيم على الخادم.

</div>

<div dir="rtl">

## الترخيص

الشيفرة: MIT. بيانات كتابة الأعداد بالكلمات: Unicode-3.0. كلاهما مجاني.

[الدليل الكامل بالإنجليزية](../README.md)

*تُرجمت هذه الصفحة بالذكاء الاصطناعي. نرحّب بتصحيحات الناطقين باللغة.* [GitHub Issues](https://github.com/amnyqb/any-numerals/issues)

</div>
