[English](../README.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [اردو](README.ur.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [中文](README.zh.md) · **日本語** · [Español](README.es.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Bahasa Indonesia](README.id.md)

# any-numerals

**自分の文字で数字を入力。キーボードの言語切り替えは不要です。**

電話番号や PIN コードを入力するためだけに、キーボードの言語を切り替えなければならない人が大勢います。入力欄に属性を 1 つ追加すれば、その必要はなくなります。圧縮時 2.4 KB、依存ライブラリなし、すべてブラウザー内で動作します。

**誰でも無料：商用も含め、自由に使用、変更、共有できます。** ([MIT](../LICENSE))

| 入力 | 送信 |
|---|---|
| ٠٩١٢٣٤٥٦٧٨٩ | 09123456789 |
| ۰۹۱۲۳۴۵۶۷۸۹ | 09123456789 |
| ११०००१ | 110001 |
| 二〇二六 | 2026 |

## クイックスタート

```html
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals.min.js"></script>

<input type="tel" name="phone" data-numerals>
```

これだけです。入力欄には入力した文字がそのまま残り、フォームは 0-9 を送信します。

## 電話番号と PIN コード

```html
<input type="tel" name="phone" data-numerals>
<input type="text" name="pin" maxlength="6" pattern="[0-9]{6}" data-numerals>
```

![電話番号と PIN コード](images/phone-and-pin.png)

## 数字を言葉で表示

入力欄の下に、桁区切り付きの数字と言葉での表記が表示されます。

```html
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals.min.js"></script>
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals-words.js"></script>

<input type="text" name="amount" data-numerals data-numerals-show>
```

![数字を言葉で表示](images/number-in-words.png)

## 注意点

- `input.value` は元の文字のままです。変換後の値は `Numerals.read(input)` で取得してください。
- 秘密の PIN には `data-numerals-show` を付けないでください。番号が画面に表示されます。
- `lang="ja"` を指定してください。「二百五」は日本語では 205、中国語では 250 です。
- 認識できない文字はそのまま送信されるため、サーバー側で値を確認してください。

## ライセンス

コード：MIT。数字の読みのデータ：Unicode-3.0。どちらも無料です。

[詳しいガイド（英語）](../README.md)

*このページは AI による翻訳です。母語話者による修正を歓迎します。* [GitHub Issues](https://github.com/amnyqb/any-numerals/issues)
