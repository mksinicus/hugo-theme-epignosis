# Epignosis

A Hugo theme for building **personal knowledge bases** — flat entry structure, Wikipedia-style Pagefind search, a three-tier taxonomy (`nous` · `physis` · `techne`), automatic backlinks, and CJK-aware typography.

**Epignosis** (ἐπίγνωσις) — Ancient Greek for "true knowledge" / "intimate understanding."

Live demo: <https://mksinicus.github.io/hugo-theme-epignosis/>

## Features

- 🧠 **Knowledge base, not a blog** — flat entries with dates as metadata, no reverse-chronological bias
- 🔍 **Search everywhere** — [Pagefind](https://pagefind.app/) search: a dedicated `/search/` page with paginated results from every page, plus a Wikipedia-style hero search on the homepage
- 🏛️ **Three-category taxonomy** — `physis` (natural world), `techne` (skills), `nous` (mind); color-coded category chips and dedicated term pages
- 🏷️ **Tag cloud** — frequency-weighted chips on the tags page, with per-tag term listings
- 🔗 **Bidirectional links** — `{{< bilink >}}` shortcode (validated at build time, `errorf` on a missing target) plus an automatic **Backlinks** section on every entry; only explicit bilinks count, `relref` links do not
- 📑 **Sticky TOC sidebar** — auto-generated from headings; sticky on wide screens, stacks above the article on mobile
- 🧩 **Markdown render hooks** — local links/images resolve through global assets or page resources (with permalinks); remote URLs pass through untouched
- 📦 **Shortcode library** — note/alert/warning/example callouts, spoiler (`<details>`), two-column layout, flex rows, margin notes, heimu redaction, small caps, attribution, centered text
- 🎨 **Solarized Light code highlighting** — via Hugo's built-in Chroma (`style = "solarized-light"` in site config)
- 🇨🇳 **CJK typography** — Chinese/Japanese-aware font stacks (applied through `[lang^="zh"]` / `[lang^="ja"]` so `zh-cn` works), emphasis dots (`span.cem`), single-line `del` instead of strikethrough, underline positioning
- 📐 **SCSS toolchain** — Dart Sass + CleanCSS with Nushell build scripts; no Node/npm needed to build the theme
- 📡 **RSS autodiscovery** — feed link in the nav bar and `<head>`

## Requirements

- [Hugo](https://gohugo.io/) ≥ 0.146.0 (extended edition not required)
- [Dart Sass](https://sass-lang.com/dart-sass) (`sass`)
- [CleanCSS](https://github.com/clean-css/clean-css) (`cleancss`)
- [Pagefind](https://pagefind.app/) ≥ 1.5 (the extended binary is recommended for CJK content)
- [Nushell](https://www.nushell.sh/) for the build scripts

## Quick Start

Add the theme as a git submodule:

```bash
cd your-hugo-site
git submodule add https://github.com/mksinicus/hugo-theme-epignosis.git themes/hugo-theme-epignosis
```

Minimal site configuration (`hugo.toml`):

```toml
baseURL = "https://example.org"
languageCode = "zh-cn"
title = "My Knowledge Base"
theme = "hugo-theme-epignosis"

[taxonomies]
  tag = "tags"
  category = "category"

[frontmatter]
  lastmod = ["lastmod"]

[params]
  description = "知识库 — nous (心灵) · physis (自然) · techne (技艺)"

[markup]
  [markup.highlight]
    style = "solarized-light"
```

Or scaffold from the bundled example site (the submodule already lives at `themes/hugo-theme-epignosis`, so default theme resolution works):

```bash
cp themes/hugo-theme-epignosis/exampleSite/hugo.toml .
cp -r themes/hugo-theme-epignosis/exampleSite/content .
hugo server
```

### Assumed site structure

The nav bar links to the three categories, the tag cloud, an Archive page, and an About page, so the theme expects this layout:

```
content/
├── _index.md            # homepage hero (title + description)
├── about.md             # About page
├── pages/
│   └── _index.md        # Archive — lists every regular page
└── *.md                 # your entries (flat, no folders needed)
```

## Content authoring

### Frontmatter

```yaml
---
title: "Entry Title"
date: 2026-05-08
lastmod: 2026-06-01T12:00:00+08:00  # optional: full timestamp, set when revising an entry
author: "Author Name"            # or authors: ["A", "B"] for multiple
category: ["techne"]             # physis / techne / nous — single or array
tags: ["tag1", "tag2"]
description: "Optional summary shown under the title"
---
```

- `category` must be one of `physis`, `techne`, `nous` to get its color chip; `date` shows beneath the author block; `author`/`authors` render between the title and the date.
- `lastmod` is optional. Set it to a full ISO 8601 timestamp with timezone, in the same format as `date` (e.g. `2026-06-01T12:00:00+08:00`), when revising an existing entry. The page appends `, updated <YYYY-MM-DD>` directly after the date; if `lastmod` falls on the same day as `date`, that suffix is omitted. Omit it for new entries; `date` keeps the original publication time. With `frontmatter.lastmod = ["lastmod"]` in the site configuration, Hugo does not fall back to `date`, Git, or file modification time.

### Internal links & backlinks

Two kinds of internal links, with different semantics:

```md
<!-- Standard Hugo link: no backlink is created -->
See [the other entry]({{< relref "other-entry.md" >}}).

<!-- Bilink: validated at build, auto-titled, creates a backlink -->
See {{< bilink "other-entry.md" >}}.
See {{< bilink "other-entry.md" "Custom label" >}}.
```

- `bilink` fails the build (`errorf`) if the target doesn't exist — same safety as `relref`.
- A **Backlinks** section is appended to an entry when other pages bilink to it. Only explicit bilinks count, so backlinks stay intentional.

### Shortcodes

| Shortcode | Purpose |
|-----------|---------|
| `{{< bilink "slug.md" >}}` / `{{< bilink "slug.md" "label" >}}` | Validated bidirectional internal link |
| `{{< note >}}…{{< /note >}}` | Blue info callout (optional title: `{{< note "Title" >}}`) |
| `{{< alert "Title" >}}…{{< /alert >}}` | Yellow alert callout |
| `{{< warning "Title" >}}…{{< /warning >}}` | Red warning callout |
| `{{< example "Title" >}}…{{< /example >}}` | Example box |
| `{{< spoiler "Title" >}}…{{< /spoiler >}}` | `<details>` disclosure; title defaults to `展开` |
| `{{< redacted >}}…{{< /redacted >}}` | Heimu — black bar, reveals on hover |
| `{{< attribution >}}…{{< /attribution >}}` | Attribution/citation block |
| `{{< centered >}}…{{< /centered >}}` | Centered text |
| `{{< columns >}}…{{< column >}}…{{< /column >}}{{< /columns >}}` | Two-column flex layout |
| `{{< flexrow >}}…{{< /flexrow >}}` | Plain flex row |
| `{{< flexcent >}}…{{< /flexcent >}}` | Centered flex row |
| `{{< margin-note >}}…{{< /margin-note >}}` | Floated margin note (wide screens) |
| `{{< sc >}}…{{< /sc >}}` | Small caps |

All callouts render their inner content through Markdown.

## Code blocks

Every highlighted code block gets a toolbar (script `assets/js/code-blocks.js`, styles `scss/_code.scss`):

- Left: the language name, taken from `code`'s `language-*` / `data-lang`; `code` when the block has no language.
- Right: two text buttons, `Toggle Wrap` · `Copy Code`, separated by ` · `.

**Wrapping.** Off by default (`white-space: pre`, `word-break: normal`). Toggling adds `is-wrap` to `.code-block`, which switches to `pre-wrap` + `word-break: break-all`. `break-all` alone is enough: Chroma renders each line as a flex row, and with it the `pre` stays flush (`scrollWidth == clientWidth`) even for long unbroken identifiers.

**Wrap markers.** While wrapped, each visual line shows a ↵ at its right end. It is drawn as an SVG data-URI `background-image` on `code`, tiled with `repeat-y`, anchored right, with the tile height set to the line height (`1.5em`); `padding-right` matches the marker width (`1.1em`) so it never lands on the code. This is an approximation: the marker sits on a fixed line grid, so it also appears after hard line breaks and on empty lines, and it stays pinned to the container's right edge rather than following the last character. If you change the code font size or line height, keep the tile height in sync. A precise version would need JS: measure each visual line with `Range.getClientRects()`, group rects by row, and mark only the wrapped ones — recomputed on wrap toggle, resize, and font load.

**Unlabelled blocks.** A fence without a language gets no inline style from Chroma, so it would fall back to the generic page background. To keep the two identical, `scripts/build-css.nu` runs `hugo gen chromastyles --style <site scheme>`, writes the generated `/* Background */` rule into `scss/_chroma.scss` as `%chromastyle`, and `.code-block pre` extends it. The scheme is read from `markup.highlight.style` in the site config, which the caller passes in — there is no guessing and no fallback, a config without that key fails the build with a clear message. The values therefore come from the installed Hugo binary and the configured scheme: a Hugo update or a scheme change is picked up on the next CSS build, and both kinds of block move together. `scss/_chroma.scss` is generated and gitignored.

**Copy.** Uses the Clipboard API, falling back to `execCommand` on insecure origins (e.g. plain-HTTP LAN access); the button shows `Copied` briefly.

## Search page

`/search/` is a standalone search page (`layouts/search/list.html`, `assets/js/search-page.js`, `scss/_search.scss`). It is pure front-end over the Pagefind index that the build produces in `public/pagefind/`, so it only works on a fully built site — `hugo server` alone leaves the index missing and the page says so.

- Ten results per page, with the query and page number in the URL (`?q=…&page=N`), so results are refreshable and shareable.
- Distinct messages for an empty result set and a missing index; CJK input is debounced.
- Only entry content is indexed: the `<article>` in `layouts/_default/single.html` carries `data-pagefind-body`, while author, date, tags, summary, TOC and backlinks carry `data-pagefind-ignore`. Tags, category, archive and search pages never enter the index.
- The nav bar carries no search box: categories and Tags / Archive / About sit on the left, Search and RSS on the right. The Pagefind component assets stay in `head.html` for the homepage hero search.

## Build

The theme ships Nushell scripts; run them from the theme directory:

```bash
nu scripts/build-css.nu      # SCSS → static/css/main.css (sass + cleancss)
nu scripts/build.nu          # full site: CSS → Hugo → Pagefind
nu scripts/build-example.nu  # rebuild exampleSite & publish it into docs/ (GitHub Pages)
```

`build-css.nu` is also a Nushell module: `build.nu` and `build-example.nu` import its `build` command and hand it the site config they build for (`../../hugo.toml` and `exampleSite/hugo.toml`), so the CSS pipeline exists in exactly one place. Run directly, it defaults to `../../hugo.toml`:

```bash
nu scripts/build-css.nu --site-config path/to/hugo.toml
```

`build.nu` compiles the CSS, runs Hugo against the site **two levels up** (`../..`), then indexes `public/` with Pagefind. If you are developing a site that vendors this theme, run it from the theme folder or replicate the steps (CSS → `hugo` → `pagefind --site public --output-subdir pagefind`).

## Deployment on GitHub Pages

The repository publishes the example site from the `docs/` folder:

```bash
nu scripts/build-example.nu   # rebuilds exampleSite and replaces docs/
git add docs/ && git commit -m "rebuild example site"
git push
```

The build passes `--baseURL https://mksinicus.github.io/hugo-theme-epignosis/` so Pagefind is configured for the subpath deployment.

## Structure

```
hugo-theme-epignosis/
├── archetypes/       # Content templates (hugo new)
├── exampleSite/      # Runnable demo site (content/hugo.toml)
├── layouts/
│   ├── _default/     # baseof, home, list, single
│   ├── _default/_markup/  # link & image render hooks
│   ├── pages/        # Archive (all-pages) listing
│   ├── partials/     # nav, head, footer, backlinks
│   ├── search/       # Standalone /search/ page
│   ├── shortcodes/   # 15 shortcodes
│   └── tags/         # tag cloud + term listing
├── scss/             # SCSS source (_colors, _fonts, _shared, _layout, _home, _pagefind, _code, _search)
├── scripts/          # Nushell build scripts
├── static/           # Compiled CSS + favicon
└── docs/             # Built example site (GitHub Pages output)
```

## Styling & theming

- Single-file compiled CSS: `static/css/main.css`. Edit the SCSS sources under `scss/`, then run `nu scripts/build-css.nu [--site-config <path>]`. That script also regenerates `scss/_chroma.scss` (Chroma's base colours for unlabelled code blocks, see *Code blocks*) before compiling; the file is gitignored, so never edit it by hand.
- Colors are CSS custom properties in `:root` (`scss/_colors.scss`) — accent, surfaces, callout colors, max widths and the rest are all overridable there.
- CJK rules live in `scss/_fonts.scss`: font stacks are scoped with `[lang^="zh"]` / `[lang^="ja"]` attribute selectors so they fire for `zh-cn`/`ja-JP` documents without touching code/math fonts; `span.cem` renders the dot-under emphasis mark (print falls back to `text-emphasis`); `del` in Chinese/Japanese text draws a single rule instead of strikethrough.

## Known issues

- **Nested layout shortcodes produce empty output.** `columns`, `flexrow`, and `flexcent` pass their inner content through `{{ .Inner | markdownify }}`. When the inner content contains another shortcode (e.g. `column`), the already-rendered HTML is discarded under Goldmark's `unsafe: false`, leaving empty containers such as `<div class="flexrow twocol"></div>`. The fix is deferred.

## License

Public domain under [The Unlicense](https://unlicense.org) (see `UNLICENSE`). Fonts/styles adapted in part from [my-rmd-stylesheets](https://github.com/mksinicus/my-rmd-stylesheets). Proudly made with OpenClaw @ DeepSeek-V4-Pro.
