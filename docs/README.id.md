[English](../README.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [اردو](README.ur.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Русский](README.ru.md) · **Bahasa Indonesia**

# any-numerals

**Tulis angka dengan aksara Anda sendiri, tanpa mengganti bahasa papan ketik.**

Banyak orang harus mengganti bahasa papan ketik hanya untuk mengisi nomor telepon atau kode PIN. Tambahkan satu atribut pada kolom isian dan hal itu tidak perlu lagi. Ukurannya 2,4 KB setelah dikompresi, tanpa dependensi, dan berjalan sepenuhnya di peramban.

**Gratis untuk semua: gunakan, ubah, dan bagikan, termasuk untuk keperluan komersial.** ([MIT](../LICENSE))

| Diketik | Dikirim |
|---|---|
| ٠٩١٢٣٤٥٦٧٨٩ | 09123456789 |
| ۰۹۱۲۳۴۵۶۷۸۹ | 09123456789 |
| ११०००१ | 110001 |
| 二〇二六 | 2026 |

## Mulai cepat

```html
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals.min.js"></script>

<input type="tel" name="phone" data-numerals>
```

Itu saja. Kolom tetap menampilkan apa yang diketik pengguna, dan formulir mengirim angka 0-9.

## Nomor telepon dan kode PIN

```html
<input type="tel" name="phone" data-numerals>
<input type="text" name="pin" maxlength="6" pattern="[0-9]{6}" data-numerals>
```

![Nomor telepon dan kode PIN](images/phone-and-pin.png)

## Menampilkan angka dalam kata-kata

Angka muncul di bawah kolom dengan pemisah ribuan dan dalam kata-kata.

```html
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals.min.js"></script>
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals-words.js"></script>

<input type="text" name="amount" data-numerals data-numerals-show>
```

![Menampilkan angka dalam kata-kata](images/number-in-words.png)

## Perlu diketahui

- `input.value` tetap berisi teks asli. Gunakan `Numerals.read(input)` untuk mendapatkan nilai hasil konversi.
- Jangan tambahkan `data-numerals-show` pada PIN rahasia karena angkanya akan terlihat di layar.
- Jangan gunakan `type="number"`; peramban mungkin menolak angka dari aksara lain.
- Teks yang tidak dikenali dikirim apa adanya, jadi periksa nilainya di server.

## Lisensi

Kode: MIT. Data penulisan angka dalam kata-kata: Unicode-3.0. Keduanya gratis.

[Panduan lengkap (bahasa Inggris)](../README.md)

*Halaman ini diterjemahkan dengan AI. Koreksi dari penutur asli sangat kami harapkan.* [GitHub Issues](https://github.com/amnyqb/any-numerals/issues)
