[English](wui-codebox-en.md) | [Español](wui-codebox-es.md)

[wuijs-main-lib](../../README-en.md)

# WUICodebox

Version: `0.3`

Component for the implementation of code blocks with syntax highlighting and a copy button, applied to `<pre>` HTML elements. It highlights with regular expressions, without external dependencies, the languages `txt`, `json`, `html`, `xml`, `css`, `js`, `ts`, `python`, `ruby`, `php`, `perl`, `bash`, `markdown`, `java`, `kotlin` and `swift`.

## Sources

| Type | File |
|:----:| ------- |
| JS   | [src/wui-js/main/codebox/wui-codebox-0.3.js](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/codebox/wui-codebox-0.3.js) |
| CSS  | [src/wui-js/main/codebox/wui-codebox-0.3.css](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/codebox/wui-codebox-0.3.css) |
| CSS  | [src/wui-js/main/codebox/wui-codebox-0.3.root.css](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/codebox/wui-codebox-0.3.root.css) |
| CSS  | [src/wui-js/main/codebox/wui-codebox-0.3.styles.css](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/codebox/wui-codebox-0.3.styles.css) |

## Constructor

| Type       | Description |
| ---------- | ----------- |
| WUICodebox | `WUICodebox([properties])`<br><br>Parameters:<br>**• properties:** `object` *optional* |

## Properties

| Property           | Type      | Default value    | Description |
| ------------------ | --------- | ---------------- | ----------- |
| selector           | `string`  | `".wui-codebox"` | (get/set)<br><br>CSS selector that defines the `<pre>` HTML elements to highlight. Every match is included. |
| type               | `string`  | `"txt"`          | (get/set)<br><br>Default language, when it is not detected from the element classes. See [Language detection](#language-detection). |
| style              | `string`  | `"default"`      | (get/set)<br><br>Color style, written to the `data-style` attribute of each element.<br><br>Values:<br>• `"default"`<br>• `"github"`<br>• `"vscode"`<br>• `"xcode"`<br>• `"theme"`<br><br>With `"theme"` the colors are inherited from the page: from WUIPluginBodyTheme (`--wuiplugin-bodytheme-code-*` variables) or, without the plugin, from the `--wui-codebox-code-*` variables. |
| lineNumbering      | `boolean` | `true`           | (get/set)<br><br>Defines whether a numbering column is prepended to each line. |
| copyButton         | `boolean` | `true`           | (get/set)<br><br>Defines whether a copy-to-clipboard button is inserted next to each element. |
| copyButtonPosition | `string`  | `"top-right"`    | (get/set)<br><br>Copy button position.<br><br>Values:<br>• `"top-right"`<br>• `"bottom-right"` |

## Methods

| Method            | Return type                | Description |
| ----------------- | -------------------------- | ----------- |
| getElements       | `NodeList`                 | `getElements()`<br><br>Returns the HTML elements matching the selector in the last highlight. |
| getButtonElements | `Array<HTMLButtonElement>` | `getButtonElements()`<br><br>Returns the copy buttons paired with the matching elements. |
| init              | `void`                     | `init()`<br><br>Initializes the object: assigns the copy button built-in icons if the theme does not define them, and calls `highlightAll()`. |
| highlightContent  | `string`                   | `highlightContent(content[, options])`<br><br>Returns the highlighted HTML of a text, without changing the DOM.<br><br>Parameters:<br>**• content:** `string`<br>**• options:** `object` *optional*, with the `type` and `lineNumbering` options, which replace the object ones. |
| highlightElement  | `void`                     | `highlightElement(element[, options])`<br><br>Highlights an element and creates or replaces its copy button.<br><br>Parameters:<br>**• element:** `HTMLElement`<br>**• options:** `object` *optional*, with the `lineNumbering` option. |
| highlightAll      | `void`                     | `highlightAll([options])`<br><br>Searches again the selector elements and highlights each one.<br><br>Parameters:<br>**• options:** `object` *optional* |
| destroy           | `void`                     | `destroy()`<br><br>Destructor. Releases the elements reference, without removing them from the DOM. |

<a name="language-detection"></a>

## Language detection

The language of each element is taken from its classes: any class other than `wui-codebox` that matches a known language or alias (`py`, `rb`, `sh`, `md`, `kt`, `jsx`, among others). So `<pre class="wui-codebox js">` is enough to highlight JavaScript; the `type` property is used only when no class matches.

## CSS Variables

| Variable                               | Description |
| -------------------------------------- | ----------- |
| `--wui-codebox-maxheight`              | Maximum height of the code block. |
| `--wui-codebox-borderwidth`            | Border width of the code block. |
| `--wui-codebox-borderradius`           | Border radius of the code block. |
| `--wui-codebox-bordercolor`            | Border color of the code block. |
| `--wui-codebox-bgcolor`                | Background color of the code block. |
| `--wui-codebox-scroll-bgcolor-out`     | Background color of the scroll bar in normal state. |
| `--wui-codebox-scroll-bgcolor-over`    | Background color of the scroll bar in hover/focus state. |
| `--wui-codebox-copyicon-src`           | Copy button icon image (URL or data URI). With `none`, `init()` assigns the built-in icon. |
| `--wui-codebox-copyicon-color`         | Copy button icon color. |
| `--wui-codebox-copiedicon-src`         | Copy button icon image after copying (URL or data URI). With `none`, `init()` assigns the built-in icon. |
| `--wui-codebox-copiedicon-color`       | Copy button icon color after copying. |
| `--wui-codebox-line-bgcolor-over`      | Background color of the line in hover/focus state. |
| `--wui-codebox-linenumber-width`       | Width of the line numbering column. |
| `--wui-codebox-linenumber-color`       | Line numbers color. |
| `--wui-codebox-linenumber-bordercolor` | Border color of the line numbering column. |
| `--wui-codebox-textcolor`              | Text color of the code block. |
| `--wui-codebox-textsize`               | Text size of the code block. |
| `--wui-codebox-code-command`           | Highlight color of commands in the `theme` style (`light-dark()`). |
| `--wui-codebox-code-comment`           | Highlight color of comments in the `theme` style (`light-dark()`). |
| `--wui-codebox-code-string`            | Highlight color of strings in the `theme` style (`light-dark()`). |
| `--wui-codebox-code-keyword`           | Highlight color of keywords in the `theme` style (`light-dark()`). |
| `--wui-codebox-code-number`            | Highlight color of numbers in the `theme` style (`light-dark()`). |
| `--wui-codebox-code-tag`               | Highlight color of tags in the `theme` style (`light-dark()`). |
| `--wui-codebox-code-attr`              | Highlight color of attributes in the `theme` style (`light-dark()`). |
| `--wui-codebox-code-selector`          | Highlight color of selectors in the `theme` style (`light-dark()`). |
| `--wui-codebox-code-property`          | Highlight color of properties in the `theme` style (`light-dark()`). |
| `--wui-codebox-code-function`          | Highlight color of functions in the `theme` style (`light-dark()`). |
| `--wui-codebox-code-operator`          | Highlight color of operators in the `theme` style (`light-dark()`). |
| `--wui-codebox-code-variable`          | Highlight color of variables in the `theme` style (`light-dark()`). |
| `--wui-codebox-code-constant`          | Highlight color of constants in the `theme` style (`light-dark()`). |
| `--wui-codebox-code-decorator`         | Highlight color of decorators in the `theme` style (`light-dark()`). |
| `--wui-codebox-code-type`              | Highlight color of types in the `theme` style (`light-dark()`). |
| `--wui-codebox-code-builtin`           | Highlight color of language built-ins in the `theme` style (`light-dark()`). |
| `--wui-codebox-code-color`             | Highlight color of color values in the `theme` style (`light-dark()`). |
| `--wui-codebox-code-regex`             | Highlight color of regular expressions in the `theme` style (`light-dark()`). |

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

.my-codebox {}

.output {
	font-family: monospace;
}
```

HTML header:

```html
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/codebox/wui-codebox-0.3.root.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/codebox/wui-codebox-0.3.styles.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/codebox/wui-codebox-0.3.css">
<script type="text/javascript" src="/libraries/wui-js/main/codebox/wui-codebox-0.3.js"></script>
```

HTML code:

```html
<nav>
	<pre class="wui-codebox js my-codebox">
const sum = (a, b) => {
	return a + b;
};
</pre>
</nav>
```

JS code:

```js
const init = () => {
	const codebox = new WUICodebox({
		selector: ".wui-codebox.my-codebox",
		//type: "txt",
		style: "github",
		//lineNumbering: true,
		//copyButton: true,
		//copyButtonPosition: "top-right"
	});
	codebox.init();
}

window.addEventListener("DOMContentLoaded", init);
```

> [!IMPORTANT]
> The `github`, `vscode` and `xcode` styles are defined in `wui-codebox-0.3.styles.css`, which must be loaded together with `wui-codebox-0.3.css`. The `wui.js` loader loads it automatically.

> [!TIP]
> You can check this working example at the link: [http://docs.wuijs.dev/pages/docs/home/?id=wuijs-demos-main-codebox-basic&lang=en](http://docs.wuijs.dev/pages/docs/home/?id=wuijs-demos-main-codebox-basic&lang=en).
