[English](../README.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [اردو](README.ur.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · **Português** · [Русский](README.ru.md) · [Bahasa Indonesia](README.id.md)

# any-numerals

**Escreva números na sua própria escrita, sem trocar o idioma do teclado.**

Muitas pessoas precisam trocar o idioma do teclado só para digitar um número de telefone ou um código PIN. Adicione um atributo ao campo e isso deixa de ser necessário. Tem 2,4 KB comprimida, não tem dependências e funciona inteiramente no navegador.

**Gratuita para todos: use, modifique e compartilhe, inclusive para fins comerciais.** ([MIT](../LICENSE))

| Digitado | Enviado |
|---|---|
| ٠٩١٢٣٤٥٦٧٨٩ | 09123456789 |
| ۰۹۱۲۳۴۵۶۷۸۹ | 09123456789 |
| ५६००३४ | 560034 |
| 二〇二六 | 2026 |

## Início rápido

```html
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals.min.js"></script>

<input type="tel" name="phone" data-numerals>
```

É só isso. O campo mantém o que o usuário digitou e o formulário envia os dígitos 0-9.

## Números de telefone e códigos PIN

```html
<input type="tel" name="phone" data-numerals>
<input type="text" name="pin" maxlength="6" pattern="[0-9]{6}" data-numerals>
```

![Números de telefone e códigos PIN](images/phone-and-pin.png)

## Mostrar o número por extenso

O número aparece abaixo do campo, com separadores de milhar e por extenso.

```html
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals.min.js"></script>
<script src="https://cdn.jsdelivr.net/gh/amnyqb/any-numerals@main/numerals-words.js"></script>

<input type="text" name="amount" data-numerals data-numerals-show>
```

![Mostrar o número por extenso](images/number-in-words.png)

## Bom saber

- `input.value` continua sendo o texto original. Use `Numerals.read(input)` para obter o valor convertido.
- Não adicione `data-numerals-show` a um PIN secreto: ele mostraria o número na tela.
- Não use `type="number"`: o navegador pode recusar dígitos de outras escritas.
- O texto não reconhecido é enviado como está, portanto verifique os valores no servidor.

## Licença

Código: MIT. Dados para escrever números por extenso: Unicode-3.0. Ambos são gratuitos.

[Guia completo (em inglês)](../README.md)

*Página traduzida por IA. Correções de falantes nativos são bem-vindas.* [GitHub Issues](https://github.com/amnyqb/any-numerals/issues)
