[English](../README.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [اردو](README.ur.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [中文](README.zh.md) · [日本語](README.ja.md) · **Español** · [Français](README.fr.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Bahasa Indonesia](README.id.md)

# any-numerals

**Escribe números en tu propia escritura, sin cambiar el idioma del teclado.**

Muchas personas tienen que cambiar el idioma del teclado solo para introducir un número de teléfono o un código PIN. Añade un atributo al campo y ya no hará falta. Ocupa 2,4 KB comprimida, no tiene dependencias y funciona por completo en el navegador.

**Gratis para todos: úsala, modifícala y compártela, incluso con fines comerciales.** ([MIT](../LICENSE))

| Se escribe | Se envía |
|---|---|
| ٠٩١٢٣٤٥٦٧٨٩ | 09123456789 |
| ۰۹۱۲۳۴۵۶۷۸۹ | 09123456789 |
| ११०००१ | 110001 |
| 二〇二六 | 2026 |

## Inicio rápido

```html
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals.min.js"></script>

<input type="tel" name="phone" data-numerals>
```

Eso es todo. El campo conserva lo que escribió el usuario y el formulario envía los dígitos 0-9.

## Números de teléfono y códigos PIN

```html
<input type="tel" name="phone" data-numerals>
<input type="text" name="pin" maxlength="6" pattern="[0-9]{6}" data-numerals>
```

![Números de teléfono y códigos PIN](images/phone-and-pin.png)

## Mostrar el número en palabras

El número aparece debajo del campo, con separadores de miles y en palabras.

```html
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals.min.js"></script>
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals-words.js"></script>

<input type="text" name="amount" data-numerals data-numerals-show>
```

![Mostrar el número en palabras](images/number-in-words.png)

## Conviene saber

- `input.value` sigue siendo el texto original. Usa `Numerals.read(input)` para obtener el valor convertido.
- No añadas `data-numerals-show` a un PIN secreto: mostraría el número en pantalla.
- No uses `type="number"`: el navegador puede rechazar los dígitos de otras escrituras.
- El texto no reconocido se envía tal cual, así que comprueba los valores en el servidor.

## Licencia

Código: MIT. Datos para escribir números en palabras: Unicode-3.0. Ambos son gratuitos.

[Guía completa (en inglés)](../README.md)

*Página traducida con IA. Agradecemos las correcciones de hablantes nativos.* [GitHub Issues](https://github.com/amnyqb/any-numerals/issues)
