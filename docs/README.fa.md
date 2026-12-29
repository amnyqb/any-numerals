[English](../README.md) · [العربية](README.ar.md) · **فارسی** · [اردو](README.ur.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Bahasa Indonesia](README.id.md)

# any-numerals

<div dir="rtl">

**اعداد را با خط خودتان بنویسید، بدون تغییر زبان صفحه‌کلید.**

بسیاری از مردم فقط برای وارد کردن شمارهٔ تلفن یا کد PIN ناچارند زبان صفحه‌کلید را عوض کنند. با افزودن یک ویژگی به فیلد، دیگر نیازی به این کار نیست. حجم فشردهٔ کتابخانه ۲٫۴ کیلوبایت است، به کتابخانهٔ دیگری وابسته نیست و کاملاً در مرورگر اجرا می‌شود.

**رایگان برای همه: از آن استفاده کنید، تغییرش دهید و به اشتراک بگذارید، حتی برای کار تجاری.** ([MIT](../LICENSE))

</div>

<div dir="rtl">

| نوشته می‌شود | فرستاده می‌شود |
|---|---|
| ٠٩١٢٣٤٥٦٧٨٩ | 09123456789 |
| ۰۹۱۲۳۴۵۶۷۸۹ | 09123456789 |
| ११०००१ | 110001 |
| 二〇二六 | 2026 |

</div>

<div dir="rtl">

## شروع سریع

</div>

```html
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals.min.js"></script>

<input type="tel" name="phone" data-numerals>
```

<div dir="rtl">

همین. فیلد همان چیزی را نشان می‌دهد که کاربر نوشته است و فرم رقم‌های 0-9 را می‌فرستد.

</div>

<div dir="rtl">

## شمارهٔ تلفن و کد PIN

</div>

```html
<input type="tel" name="phone" data-numerals>
<input type="text" name="pin" maxlength="6" pattern="[0-9]{6}" data-numerals>
```

![شمارهٔ تلفن و کد PIN](images/phone-and-pin.png)

<div dir="rtl">

## نمایش عدد به حروف

عدد زیر فیلد با جداکنندهٔ هزارگان و به حروف نشان داده می‌شود.

</div>

```html
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals.min.js"></script>
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals-words.js"></script>

<input type="text" name="amount" data-numerals data-numerals-show>
```

![نمایش عدد به حروف](images/number-in-words.png)

<div dir="rtl">

## نکته‌های مهم

- مقدار `input.value` همان متن اصلی است. برای مقدار تبدیل‌شده از `Numerals.read(input)` استفاده کنید.
- برای PIN محرمانه از `data-numerals-show` استفاده نکنید، چون عدد را روی صفحه نشان می‌دهد.
- از <code dir="ltr">type="number"</code> استفاده نکنید؛ ممکن است مرورگر رقم‌های فارسی را نپذیرد.
- متن ناشناخته همان‌طور که نوشته شده فرستاده می‌شود، پس مقدارها را در سرور بررسی کنید.

</div>

<div dir="rtl">

## مجوز

کد: MIT. داده‌های نوشتن عدد به حروف: Unicode-3.0. هر دو رایگان‌اند.

[راهنمای کامل به انگلیسی](../README.md)

*این صفحه با هوش مصنوعی ترجمه شده است. از اصلاحات فارسی‌زبانان استقبال می‌کنیم.* [GitHub Issues](https://github.com/amnyqb/any-numerals/issues)

</div>
