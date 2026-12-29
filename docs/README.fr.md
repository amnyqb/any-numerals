[English](../README.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [اردو](README.ur.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [Español](README.es.md) · **Français** · [Português](README.pt.md) · [Русский](README.ru.md) · [Bahasa Indonesia](README.id.md)

# any-numerals

**Écrivez les nombres dans votre écriture, sans changer la langue du clavier.**

Beaucoup de personnes doivent changer la langue de leur clavier simplement pour saisir un numéro de téléphone ou un code PIN. Ajoutez un attribut au champ et ce n’est plus nécessaire. 2,4 Ko compressée, sans dépendance, la bibliothèque fonctionne entièrement dans le navigateur.

**Gratuite pour tous : utilisez-la, modifiez-la et partagez-la, même à des fins commerciales.** ([MIT](../LICENSE))

| Saisi | Envoyé |
|---|---|
| ٠٩١٢٣٤٥٦٧٨٩ | 09123456789 |
| ۰۹۱۲۳۴۵۶۷۸۹ | 09123456789 |
| ११०००१ | 110001 |
| 二〇二六 | 2026 |

## Démarrage rapide

```html
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals.min.js"></script>

<input type="tel" name="phone" data-numerals>
```

C’est tout. Le champ conserve ce que l’utilisateur a saisi et le formulaire envoie les chiffres 0-9.

## Numéros de téléphone et codes PIN

```html
<input type="tel" name="phone" data-numerals>
<input type="text" name="pin" maxlength="6" pattern="[0-9]{6}" data-numerals>
```

![Numéros de téléphone et codes PIN](images/phone-and-pin.png)

## Afficher le nombre en toutes lettres

Le nombre apparaît sous le champ, avec des séparateurs de milliers et en toutes lettres.

```html
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals.min.js"></script>
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals-words.js"></script>

<input type="text" name="amount" data-numerals data-numerals-show>
```

![Afficher le nombre en toutes lettres](images/number-in-words.png)

## Bon à savoir

- `input.value` reste le texte d’origine. Utilisez `Numerals.read(input)` pour obtenir la valeur convertie.
- N’ajoutez pas `data-numerals-show` à un code PIN secret : il s’afficherait à l’écran.
- N’utilisez pas `type="number"` : le navigateur peut refuser les chiffres d’autres écritures.
- Le texte non reconnu est envoyé tel quel ; vérifiez donc les valeurs sur le serveur.

## Licence

Code : MIT. Données d’écriture des nombres en lettres : Unicode-3.0. Les deux sont gratuites.

[Guide complet (en anglais)](../README.md)

*Page traduite par IA. Les corrections de locuteurs natifs sont les bienvenues.* [GitHub Issues](https://github.com/amnyqb/any-numerals/issues)
