[English](../README.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [اردو](README.ur.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Português](README.pt.md) · **Русский** · [Bahasa Indonesia](README.id.md)

# any-numerals

**Пишите числа своей письменностью, не переключая раскладку клавиатуры.**

Многим людям приходится переключать язык клавиатуры только для того, чтобы ввести номер телефона или PIN-код. Добавьте к полю один атрибут, и это больше не понадобится. Размер в сжатом виде 2,4 КБ, зависимостей нет, всё работает прямо в браузере.

**Бесплатно для всех: используйте, изменяйте и распространяйте, в том числе в коммерческих целях.** ([MIT](../LICENSE))

| Введено | Отправлено |
|---|---|
| ٠٩١٢٣٤٥٦٧٨٩ | 09123456789 |
| ۰۹۱۲۳۴۵۶۷۸۹ | 09123456789 |
| ११०००१ | 110001 |
| 二〇二六 | 2026 |

## Быстрый старт

```html
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals.min.js"></script>

<input type="tel" name="phone" data-numerals>
```

Это всё. В поле остаётся то, что ввёл пользователь, а форма отправляет цифры 0-9.

## Номера телефонов и PIN-коды

```html
<input type="tel" name="phone" data-numerals>
<input type="text" name="pin" maxlength="6" pattern="[0-9]{6}" data-numerals>
```

![Номера телефонов и PIN-коды](images/phone-and-pin.png)

## Показ числа словами

Число появляется под полем с разделителями тысяч и словами.

```html
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals.min.js"></script>
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals-words.js"></script>

<input type="text" name="amount" data-numerals data-numerals-show>
```

![Показ числа словами](images/number-in-words.png)

## Полезно знать

- `input.value` содержит исходный текст. Чтобы получить преобразованное значение, используйте `Numerals.read(input)`.
- Не добавляйте `data-numerals-show` к секретному PIN-коду: число появится на экране.
- Не используйте `type="number"`: браузер может не принять цифры других письменностей.
- Нераспознанный текст отправляется как есть, поэтому проверяйте значения на сервере.

## Лицензия

Код: MIT. Данные для записи чисел словами: Unicode-3.0. И то и другое бесплатно.

[Полное руководство (на английском)](../README.md)

*Страница переведена с помощью ИИ. Будем рады исправлениям от носителей языка.* [GitHub Issues](https://github.com/amnyqb/any-numerals/issues)
