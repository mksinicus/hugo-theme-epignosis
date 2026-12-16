---
title: "Markup Display Test (English)"
date: "2026-12-17T01:35:00+08:00"
contentLang: "en"
authors: ["Test Author"]
category: ["techne"]
tags: ["测试"]
public: true
---

This page checks how the theme renders common markup. The title is the page `<h1>`; the body starts at `<h2>`.

## Heading Levels

### Third-level heading

#### Fourth-level heading

##### Fifth-level heading

###### Sixth-level heading

## Paragraphs and Line Breaks

A normal paragraph. First sentence. Second sentence. Chinese punctuation: “double quotes”, ‘single quotes’, ——em dash, ……ellipsis.

English punctuation: "double quotes", 'single quotes', em-dash --- and en-dash --, ellipsis ...

This line ends with two spaces,  
so this is a hard line break.

This is an ordinary soft line break,
which should join into one paragraph.

## Inline Emphasis

- Italic: *emphasis*
- Bold: **strong**
- Bold italic: ***strong emphasis***
- Strikethrough: ~~strikethrough~~
- Inline code: `inline code`
- Small caps: {{< sc >}}Small Caps{{< /sc >}}, next to normal text
- Sub/superscript syntax: not enabled in Goldmark; the single tilde in `H~2~O` is treated as strikethrough, and `x^2^` is rendered literally
- External link: [Example](https://example.com)
- Internal link: [About](/about/)
- Autolink: https://example.com

## Lists

Unordered list:

- First item
- Second item
  - Nested item A
  - Nested item B
    - Third-level nest
- Third item

Ordered list:

1. Step one
2. Step two
   1. Substep one
   2. Substep two
3. Step three

Task list:

- [ ] An unfinished item
- [x] A finished item
- [ ] Another unfinished item

Definition list:

Term one
: Definition of term one.

Term two
: First definition of term two.
: Second definition of term two.

## Blockquotes

> This is a blockquote.
>
> The second paragraph inside the quote, with **bold** and *italic*.
>
> > A nested blockquote.
>
> Back to the outer quote.

## Tables

| Left-aligned | Centered | Right-aligned |
|:-------------|:--------:|--------------:|
| Content A | Content B | Content C |
| A longer cell | middle | 123 |
| `code` | **bold** | [link](/about/) |

## Code Blocks

Inline code and a code block: `const x = 1`

```js
function greet(name) {
  return `hello, ${name}`;
}
```

```
Code block without a language label
second line
```

## Horizontal Rule

Above the rule.

---

Below the rule.

## Footnotes

Here is a footnote reference[^1] and a second one[^2].

[^1]: Content of the first footnote.
[^2]: Content of the second footnote.

## Callout Cards

{{< note >}}
Blue note card containing **markdown**.
{{< /note >}}

{{< alert >}}
Yellow alert card.
{{< /alert >}}

{{< warning >}}
Red warning card.
{{< /warning >}}

{{< example >}}
Grey example card.
{{< /example >}}

## Collapsible and Hidden

{{< spoiler "Click to expand" >}}
Content inside the spoiler, with *italic* and `code`.
{{< /spoiler >}}

Inline hidden text: {{< redacted >}}secret content{{< /redacted >}}, revealed on hover.

## Layout Shortcodes

{{< centered >}}
A centered line of text.
{{< /centered >}}

{{< columns >}}
{{< column >}}
Left column: **the first column**.
{{< /column >}}
{{< column >}}
Right column: *the second column*.
{{< /column >}}
{{< /columns >}}

{{< flexrow >}}
{{< column >}}Flex item one{{< /column >}}
{{< column >}}Flex item two{{< /column >}}
{{< column >}}Flex item three{{< /column >}}
{{< /flexrow >}}

> Learning without thought is labor lost; thought without learning is perilous.
>
> {{< attribution >}}The Analects, Book II{{< /attribution >}}

{{< margin-note >}}
A longer margin note: when the window is wide enough it floats in the right margin, and when it is too narrow it returns to the text flow while keeping a slightly smaller font size.
{{< /margin-note >}}
