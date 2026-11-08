[English](wui-markdown-en.md) | [Español](wui-markdown-es.md)

[wuijs-main-lib](../../README-en.md)

# WUIMarkdown

Version: `0.3`

Utilities for converting Markdown to HTML, aimed at documentation sites: auto-numbered headings and a WUITree-compatible index, tables, nested lists, callout blockquotes (`> [!NOTE]`, `TIP`, `IMPORTANT`, `WARNING`, `CAUTION`), code blocks and link rewriting rules, without external dependencies.

## Sources

| Type | File |
|:----:| ------- |
| JS   | [src/wui-js/main/markdown/wui-markdown-0.3.js](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/markdown/wui-markdown-0.3.js) |
| CSS  | [src/wui-js/main/markdown/wui-markdown-0.3.css](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/markdown/wui-markdown-0.3.css) |
| CSS  | [src/wui-js/main/markdown/wui-markdown-0.3.root.css](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/markdown/wui-markdown-0.3.root.css) |
| CSS  | [src/wui-js/main/markdown/wui-markdown-0.3.texts.css](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/markdown/wui-markdown-0.3.texts.css) |

## Constructor

| Type        | Description |
| ----------- | ----------- |
| WUIMarkdown | `WUIMarkdown([properties])`<br><br>Parameters:<br>**• properties:** `object` *optional* |

## Properties

| Property                | Type      | Default value          | Description |
| ----------------------- | --------- | ---------------------- | ----------- |
| content                 | `string`  | `""`                   | (get/set)<br><br>Markdown text to convert. It can be replaced on each call with `parse({ content })`. |
| lang                    | `string`  | `"es"`                 | (get/set)<br><br>2-letter language code, added as a class to callout blockquotes (`> [!NOTE]`, etc.), which defines the language of their titles (`wui-markdown-0.3.texts.css`). |
| strict                  | `boolean` | `true`                 | (get/set)<br><br>When `false`, a table row with all its cells empty is treated as a headerless body instead of a header row. |
| ignoreTitles            | `array`   | `[]`                   | (get/set)<br><br>Exact heading lines (e.g. `"## Internal"`) whose content is converted to HTML but excluded from the index and the numbering. |
| includeOrderInTitles    | `boolean` | `true`                 | (get/set)<br><br>Prepends to each heading text its order number (`"2.1. Title"`). |
| includeOrderInMainTitle | `boolean` | `false`                | (get/set)<br><br>When `true` it also includes the order number of level 1 headings; when `false` the first segment is omitted. |
| targetPrefix            | `string`  | `"wui-markdown-title"` | (get/set)<br><br>Prefix of the `id` attributes generated for headings (`{prefix}-{order}`, with dots replaced by dashes). |
| preClass                | `string`  | `"wui-codebox"`        | (get/set)<br><br>Class applied to the generated `<pre>` blocks, which allows highlighting them with WUICodebox. |
| forceAbsolutePaths      | `boolean` | `false`                | (get/set)<br><br>Resolves relative link and image URLs against the document URL (`parse({ source })`). |
| githubUserContent       | `boolean` | `false`                | (get/set)<br><br>Rewrites `github.com/.../blob/...` URLs to their `raw.githubusercontent.com` equivalents. |
| linkRules               | `array`   | `[]`                   | (get/set)<br><br>Link rewriting rules `[{ regexp, href, target, onclick }]`. The first matching rule replaces the link `href`, `target` and `onclick` attributes; the original URL is kept in `data-href`. |

## Methods

| Method | Return type | Description |
| ------ | ----------- | ----------- |
| init   | `void`      | `init()`<br><br>Initializes the object: assigns the callout blockquotes built-in icons if the theme does not define them. |
| parse  | `object`    | `parse([options])`<br><br>Converts the Markdown text and returns `{ index, htmlContent }`, where `index` is a WUITree-compatible node array (`{ id, text, nodes }`) built from the headings.<br><br>Parameters:<br>**• options:** `object` *optional*, with the same options as the object (except `preClass`) plus `source`, the document URL. |

## CSS Variables

| Variable                                       | Description |
| ---------------------------------------------- | ----------- |
| `--wui-markdown-lineheight`                    | Line height of the document. |
| `--wui-markdown-textfont`                      | Text font of the document. |
| `--wui-markdown-textweight`                    | Text weight of the document. |
| `--wui-markdown-textcolor`                     | Text color of the document. |
| `--wui-markdown-title1-textfont`               | Text font of level 1 headings. |
| `--wui-markdown-title1-textsize`               | Text size of level 1 headings. |
| `--wui-markdown-title1-textweight`             | Text weight of level 1 headings. |
| `--wui-markdown-title1-textcolor`              | Text color of level 1 headings. |
| `--wui-markdown-title2-textfont`               | Text font of level 2 headings. |
| `--wui-markdown-title2-textsize`               | Text size of level 2 headings. |
| `--wui-markdown-title2-textweight`             | Text weight of level 2 headings. |
| `--wui-markdown-title2-textcolor`              | Text color of level 2 headings. |
| `--wui-markdown-title3-textfont`               | Text font of level 3 headings. |
| `--wui-markdown-title3-textsize`               | Text size of level 3 headings. |
| `--wui-markdown-title3-textweight`             | Text weight of level 3 headings. |
| `--wui-markdown-title3-textcolor`              | Text color of level 3 headings. |
| `--wui-markdown-hline-width`                   | Horizontal rule width. |
| `--wui-markdown-hline-color`                   | Color of the horizontal rule. |
| `--wui-markdown-table-valign`                  | Content vertical alignment of tables. |
| `--wui-markdown-table-borderradius`            | Border radius of tables. |
| `--wui-markdown-table-bordercolor`             | Border color of tables. |
| `--wui-markdown-table-scroll-bgcolor-out`      | Background color of the tables scroll bar in normal state. |
| `--wui-markdown-table-scroll-bgcolor-over`     | Background color of the tables scroll bar in hover/focus state. |
| `--wui-markdown-table-header-bordercolor`      | Border color of the tables header. |
| `--wui-markdown-table-header-textalign`        | Text horizontal alignment of the tables header. |
| `--wui-markdown-table-rows-bordercolor`        | Border color of the tables rows. |
| `--wui-markdown-table-rows-bgcolor-even`       | Background color of the tables even rows. |
| `--wui-markdown-table-rows-bgcolor-over`       | Background color of the tables rows in hover/focus state. |
| `--wui-markdown-blockquote-iconsize`           | Blockquote icon size. |
| `--wui-markdown-blockquote-radius`             | Border radius of blockquotes. |
| `--wui-markdown-blockquote-border`             | Border width of blockquotes. |
| `--wui-markdown-blockquote-borderleft`         | Left border width of blockquotes. |
| `--wui-markdown-blockquote-bordercolor`        | Border color of blockquotes. |
| `--wui-markdown-blockquote-bgcolor`            | Background color of blockquotes. |
| `--wui-markdown-blockquote-padding`            | Padding of blockquotes. |
| `--wui-markdown-blockquote-default-altcolor`   | Accent color (left border, icon and title) of untyped blockquotes. |
| `--wui-markdown-blockquote-note-altcolor`      | Accent color (left border, icon and title) of `NOTE` blockquotes. |
| `--wui-markdown-blockquote-noteicon-src`       | Icon image of `NOTE` blockquotes (URL or data URI). With `none`, `init()` assigns the built-in icon. |
| `--wui-markdown-blockquote-tip-altcolor`       | Accent color (left border, icon and title) of `TIP` blockquotes. |
| `--wui-markdown-blockquote-tipicon-src`        | Icon image of `TIP` blockquotes (URL or data URI). With `none`, `init()` assigns the built-in icon. |
| `--wui-markdown-blockquote-important-altcolor` | Accent color (left border, icon and title) of `IMPORTANT` blockquotes. |
| `--wui-markdown-blockquote-importanticon-src`  | Icon image of `IMPORTANT` blockquotes (URL or data URI). With `none`, `init()` assigns the built-in icon. |
| `--wui-markdown-blockquote-warning-altcolor`   | Accent color (left border, icon and title) of `WARNING` blockquotes. |
| `--wui-markdown-blockquote-warningicon-src`    | Icon image of `WARNING` blockquotes (URL or data URI). With `none`, `init()` assigns the built-in icon. |
| `--wui-markdown-blockquote-caution-altcolor`   | Accent color (left border, icon and title) of `CAUTION` blockquotes. |
| `--wui-markdown-blockquote-cautionicon-src`    | Icon image of `CAUTION` blockquotes (URL or data URI). With `none`, `init()` assigns the built-in icon. |
| `--wui-markdown-code-borderradius`             | Border radius of inline code. |
| `--wui-markdown-code-bordercolor`              | Border color of inline code. |
| `--wui-markdown-code-bgcolor`                  | Background color of inline code. |
| `--wui-markdown-code-textsize`                 | Text size of inline code. |
| `--wui-markdown-codebox-maxheight`             | Maximum height of code blocks. |
| `--wui-markdown-codebox-borderradius`          | Border radius of code blocks. |
| `--wui-markdown-codebox-bordercolor`           | Border color of code blocks. |
| `--wui-markdown-codebox-bgcolor`               | Background color of code blocks. |
| `--wui-markdown-codebox-scroll-bgcolor-out`    | Background color of the code blocks scroll bar in normal state. |
| `--wui-markdown-codebox-scroll-bgcolor-over`   | Background color of the code blocks scroll bar in hover/focus state. |
| `--wui-markdown-codebox-textcolor`             | Text color of code blocks. |
| `--wui-markdown-codebox-textsize`              | Text size of code blocks. |
| `--wui-markdown-link-textcolor-out`            | Text color of links in normal state. |
| `--wui-markdown-link-textcolor-hover`          | Text color of links in hover state. |
| `--wui-markdown-link-textdecoration-out`       | Text decoration of links in normal state. |
| `--wui-markdown-link-textdecoration-hover`     | Text decoration of links in hover state. |
| `--wui-markdown-iframe-maxheight`              | Maximum height of `<iframe>` frames. |
| `--wui-markdown-iframe-borderradius`           | Border radius of `<iframe>` frames. |
| `--wui-markdown-iframe-bordercolor`            | Border color of `<iframe>` frames. |
| `--wui-markdown-iframe-bgcolor`                | Background color of `<iframe>` frames. |
| `--wui-markdown-iframe-textcolor`              | Text color of `<iframe>` frames. Applied to the `body` of every same-origin frame when it loads and when the light/dark color scheme changes; cross-origin frames are skipped. |

## Implementation

CSS code:

```css
html,
body {
	height: 100%;
	margin: 0;
	padding: 0;
}

nav {
	display: flex;
	margin: 10px;
	flex-direction: column;
	gap: 10px;
}

.my-markdown {}

.output {
	font-family: monospace;
}
```

HTML header:

```html
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/markdown/wui-markdown-0.3.root.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/markdown/wui-markdown-0.3.texts.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/markdown/wui-markdown-0.3.css">
<script type="text/javascript" src="/libraries/wui-js/main/markdown/wui-markdown-0.3.js"></script>
```

HTML code:

```html
<nav>
	<div class="wui-markdown my-markdown"></div>
	<div class="output"></div>
</nav>
```

JS code:

```js
const init = () => {
	const container = document.body.querySelector(".my-markdown");
	const output = document.body.querySelector(".output");
	const markdown = new WUIMarkdown({
		content: "# Title\n\n## Section\n\n> [!NOTE]\n> Note text.",
		lang: "en",
		//strict: true,
		//ignoreTitles: [],
		//includeOrderInTitles: true,
		//includeOrderInMainTitle: false,
		//targetPrefix: "wui-markdown-title",
		//preClass: "wui-codebox",
		//forceAbsolutePaths: false,
		//githubUserContent: false,
		//linkRules: []
	});
	markdown.init();
	const { index, htmlContent } = markdown.parse();
	container.innerHTML = htmlContent;
	output.textContent = `Index: ${JSON.stringify(index)}`;
}

window.addEventListener("DOMContentLoaded", init);
```

> [!IMPORTANT]
> The container of the generated HTML must have the `wui-markdown` class for the styles to apply.

> [!IMPORTANT]
> The translated titles of the callout blockquotes are defined in `wui-markdown-0.3.texts.css`, which must be loaded together with `wui-markdown-0.3.css`. The `wui.js` loader loads it automatically.

> [!TIP]
> You can check this working example at the link: [http://docs.wuijs.dev/pages/docs/home/?id=wuijs-demos-main-markdown-basic&lang=en](http://docs.wuijs.dev/pages/docs/home/?id=wuijs-demos-main-markdown-basic&lang=en).
