[English](../README.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [اردو](README.ur.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · **中文** · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Bahasa Indonesia](README.id.md)

# any-numerals

**用您自己的文字输入数字，无需切换键盘语言。**

很多人只是为了填写电话号码或 PIN 码，就不得不切换键盘语言。只需给输入框加一个属性，就不必再切换。压缩后仅 2.4 KB，无任何依赖，完全在浏览器中运行。

**人人免费：可以使用、修改和分享，也可用于商业用途。** ([MIT](../LICENSE))

| 输入 | 发送 |
|---|---|
| ٠٩١٢٣٤٥٦٧٨٩ | 09123456789 |
| ۰۹۱۲۳۴۵۶۷۸۹ | 09123456789 |
| ५६००३४ | 560034 |
| 二〇二六 | 2026 |

## 快速开始

```html
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals.min.js"></script>

<input type="tel" name="phone" data-numerals>
```

就这么简单。输入框保留用户输入的内容，表单发送的是 0-9。

## 电话号码和 PIN 码

```html
<input type="tel" name="phone" data-numerals>
<input type="text" name="pin" maxlength="6" pattern="[0-9]{6}" data-numerals>
```

![电话号码和 PIN 码](images/phone-and-pin.png)

## 用文字显示数字

数字会显示在输入框下方，带千位分隔符，并以文字写出。

```html
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals.min.js"></script>
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals-words.js"></script>

<input type="text" name="amount" data-numerals data-numerals-show>
```

![用文字显示数字](images/number-in-words.png)

## 注意事项

- `input.value` 仍是原始文本。请用 `Numerals.read(input)` 获取转换后的值。
- 不要在保密的 PIN 上使用 `data-numerals-show`，否则数字会显示在屏幕上。
- 请设置 `lang="zh"`：“二百五”在中文里是 250，在日文里是 205。
- 无法识别的文本会原样发送，因此请在服务器上检查数值。

## 许可证

代码：MIT。数字读法数据：Unicode-3.0。两者均免费。

[完整指南（英文）](../README.md)

*本页由 AI 翻译，欢迎母语者指正。* [GitHub Issues](https://github.com/amnyqb/any-numerals/issues)
