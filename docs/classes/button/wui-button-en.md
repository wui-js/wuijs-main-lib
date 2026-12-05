[English](wui-button-en.md) | [Español](wui-button-es.md)

[wuijs-main-lib](../../README-en.md)

# WUIButton

Version: `0.18`

Component for the implementation of buttons based on HTML element `<button>`.

## Sources

| Type | File |
|:----:| ---- |
| JS   | [src/wui-js/main/button/wui-button-0.18.js](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/button/wui-button-0.18.js) |
| CSS  | [src/wui-js/main/button/wui-button-0.18.css](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/button/wui-button-0.18.css) |
| CSS  | [src/wui-js/main/button/wui-button-0.18.root.css](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/button/wui-button-0.18.root.css) |

## Constructor

| Type      | Description |
| --------- | ----------- |
| WUIButton | `WUIButton([properties])`<br><br>Arguments:<br>**• properties:** `object` *optional* |

## Properties

| Property     | Type       | Default value.  | Description |
| ------------ | ---------- | --------------- | ----------- |
| selector     | `string`   | `".wui-button"` | (get/set)<br><br>CSS selector that defines the HTML element of type `HTMLButtonElement` that will be converted into the object. If more than one element matches the selector, only the first match will be included. |
| iconClass    | `string`   | `null`          | (get/set)<br><br>CSS class applied to a `<div>` element rendered before the `<span>` inside the button. When not `null`, a `<div class="{iconClass}">` is appended to the end of the existing button content. Takes precedence over `iconImage`. |
| iconImage    | `string`   | `null`          | (get/set)<br><br>URL of an image rendered as `<img src="{iconImage}">` before the `<span>` inside the button. Used only when `iconClass` is `null`. |
| text         | `string`   | `""`            | (get/set)<br><br>Text or HTML content of the element. Written inside the `<span>` when `textClass` is not `null`, or directly into the button otherwise. If the HTML element already has text, it takes precedence over the property; if it is empty, `text` is used. |
| textClass    | `string`   | `null`          | (get/set)<br><br>CSS class applied to the `<span>` element rendered inside the button. When not `null`, a `<span class="{textClass}">` is rendered instead of the raw text. |
| textData     | `object`   | `null`          | (get/set)<br><br>Plain object whose entries are added as `data-*` attributes to the `<span>` element. Arrays are rejected. Requires `textClass` to be set. Example: `{ id: "42", lang: "en" }` renders `data-id="42" data-lang="en"`. |
| submit       | `boolean`  | `false`         | (get/set)<br><br>When `true`, adds the CSS class `submit` to the `<button>` element, applying submit button styles. |
| danger       | `boolean`  | `false`         | (get/set)<br><br>When `true`, adds the CSS class `danger` to the `<button>` element, applying danger button styles. |
| warning      | `boolean`  | `false`         | (get/set)<br><br>Deprecated: alias of `danger`, kept for compatibility. |
| outlined     | `boolean`  | `false`              | (get/set)<br><br>When `true`, adds the `outlined` CSS class to the `<button>` element, applying the outline style: transparent background, and border, text and icon in the variant accent color (`--wui-button-{default,submit,danger}-bordercolor-selected`). When selected, the button is filled; when disabled, it keeps the disabled colors over a transparent background. |
| flat         | `boolean`  | `false`         | (get/set)<br><br>When `true`, adds the CSS class `flat` to the `<button>` element, applying flat button styles. |
| join         | `boolean`  | `false`         | (get/set)<br><br>When `true`, adds the CSS class `join` to the `<button>` element and joins it to the contiguous visible `join` buttons in the same container, forming a group: the gap between them, and the radius and border of the shared sides, are removed, and a separator (`::after`) divides each pair. The first and last buttons of the group keep their outer border and radius. Buttons with the `hidden` class are left out of the group. The container must hold only the group's buttons: the group does not wrap and, on mobile, the buttons shrink to fit. It can be changed after `init()`. |
| selectable   | `boolean`  | `false`         | (get/set)<br><br>Defines whether the button is selectable. |
| locked       | `boolean`  | `false`         | (get/set)<br><br>Defines whether the button is locked. |
| enabled      | `boolean`  | `true`          | (get/set)<br><br>Defines whether the button is enabled. |
| onClick      | `function` | `null`          | (get/set)<br><br>Function run when the button is clicked. The function receives as parameter:<br><br>**• selected:** `boolean`, state of selection of the button. If the `selectable` property is `false`, the parameter will be `null`. |
| onDblClick   | `function` | `null`          | (get/set)<br><br>Function run when the button is double-clicked. The function receives as parameter:<br><br>**• selected:** `boolean`, state of selection of the button. If the `selectable` property is `false`, the parameter will be `null`. |

## Methods

| Method       | Return type   | Description |
| ------------ | ------------- | ----------- |
| getElement   | `HTMLElement` | `getElement()`<br><br>Returns the HTML container element of the object. |
| getIcon      | `HTMLElement` | `getIcon()`<br><br>Returns the HTML element containing the icon. This can be a `<div>` or `<img>` element depending on the property used for its implementation, `iconClass` or `iconImage` respectively. |
| getText      | `HTMLElement` | `getText()`<br><br>Returns the HTML element containing the text. This can be a `<span>` or the same `<button>` element depending on the properties used for its implementation. |
| init         | `void`        | `init()`<br><br>Initializes the object. |
| focus        | `void`        | `focus()`<br><br>Focus the button. |
| blur         | `void`        | `blur()`<br><br>Remove the focus from the button. |
| select       | `void`        | `select()`<br><br>Select the button. Acts only if `selectable` and `enabled` are `true`. |
| unselect     | `void`        | `unselect()`<br><br>Unselect the button. Acts only if `selectable` and `enabled` are `true`. |
| isSelected   | `boolean`     | `isSelected()`<br><br>Returns if the button is selected. Returns `false` if `selectable` or `enabled` is `false`. |
| destroy      | `void`        | `destroy()`<br><br>Destroyer. |

## CSS Variables

| Variable                                    | Description |
| ------------------------------------------- | ----------- |
| `--wui-button-default-shadow`               | Shadow (`box-shadow`) of the button. |
| `--wui-button-default-minwidth`             | Minimum width of the default button. |
| `--wui-button-default-height`               | Height of the default button. |
| `--wui-button-default-borderwidth`          | Border width of the default button. |
| `--wui-button-default-borderradius`         | Corner radius of the button (`9999px` draws a capsule at any height). |
| `--wui-button-default-bordercolor-out`      | Border color of the default button in normal state. |
| `--wui-button-default-bordercolor-over`     | Border color of the default button in hover state. |
| `--wui-button-default-bordercolor-selected` | Border color of the default button in selected state. |
| `--wui-button-default-bordercolor-disabled` | Border color of the default button in disabled state. |
| `--wui-button-default-bgcolor-out`          | Background color of the default button in normal state. |
| `--wui-button-default-bgcolor-over`         | Background color of the default button in hover state. |
| `--wui-button-default-bgcolor-selected`     | Background color of the default button in selected state. |
| `--wui-button-default-bgcolor-disabled`     | Background color of the default button in disabled state. |
| `--wui-button-default-horizontalpadding`         | Maximum horizontal padding of the default button. The applied value is computed with `clamp(min(7px, maximum), 2.5vw, maximum)`: it is 2.5% of the screen width, shrinks on narrow screens down to a minimum of `7px` (or down to the maximum if it is less than `7px`) and does not exceed the maximum. With the default value (`20px`), the padding is `7px` up to 280px wide and reaches `20px` from 800px. |
| `--wui-button-default-verticalpadding`          | Vertical padding of the default button. |
| `--wui-button-default-textcolor-out`        | Text color of the default button in normal state. |
| `--wui-button-default-textcolor-over`       | Text color of the default button in hover state. |
| `--wui-button-default-textcolor-selected`   | Text color of the default button in selected state. |
| `--wui-button-default-textcolor-disabled`   | Text color of the default button in disabled state. |
| `--wui-button-default-textsize`             | Text size of the default button. |
| `--wui-button-submit-minwidth`              | Minimum width of the submit button. |
| `--wui-button-submit-height`                | Height of the submit button. |
| `--wui-button-submit-bordercolor-out`       | Border color of the submit button in normal state. |
| `--wui-button-submit-bordercolor-over`      | Border color of the submit button in hover state. |
| `--wui-button-submit-bordercolor-selected`  | Border color of the submit button in selected state. |
| `--wui-button-submit-bordercolor-disabled`  | Border color of the submit button in disabled state. |
| `--wui-button-submit-bgcolor-out`           | Background color of the submit button in normal state. |
| `--wui-button-submit-bgcolor-over`          | Background color of the submit button in hover state. |
| `--wui-button-submit-bgcolor-selected`      | Background color of the submit button in selected state. |
| `--wui-button-submit-bgcolor-disabled`      | Background color of the submit button in disabled state. |
| `--wui-button-submit-textcolor-out`         | Text color of the submit button in normal state. |
| `--wui-button-submit-textcolor-over`        | Text color of the submit button in hover state. |
| `--wui-button-submit-textcolor-selected`    | Text color of the submit button in selected state. |
| `--wui-button-submit-textcolor-disabled`    | Text color of the submit button in disabled state. |
| `--wui-button-submit-textsize`              | Text size of the submit button. |
| `--wui-button-danger-bordercolor-out`       | Border color of the danger button in normal state. |
| `--wui-button-danger-bordercolor-over`      | Border color of the danger button in hover state. |
| `--wui-button-danger-bordercolor-selected`  | Border color of the danger button in selected state. |
| `--wui-button-danger-bordercolor-disabled`  | Border color of the danger button in disabled state. |
| `--wui-button-danger-bgcolor-out`           | Background color of the danger button in normal state. |
| `--wui-button-danger-bgcolor-over`          | Background color of the danger button in hover state. |
| `--wui-button-danger-bgcolor-selected`      | Background color of the danger button in selected state. |
| `--wui-button-danger-bgcolor-disabled`      | Background color of the danger button in disabled state. |
| `--wui-button-danger-textcolor-out`         | Text color of the danger button in normal state. |
| `--wui-button-danger-textcolor-over`        | Text color of the danger button in hover state. |
| `--wui-button-danger-textcolor-selected`    | Text color of the danger button in selected state. |
| `--wui-button-danger-textcolor-disabled`    | Text color of the danger button in disabled state. |
| `--wui-button-join-bordercolor-out` | Border color of joined buttons without `submit` or `danger` style, in normal state. |
| `--wui-button-join-bordercolor-disabled` | Border color of disabled joined buttons. |
| `--wui-button-join-bordercolor-submit-out` | Border color of joined `submit` buttons, in normal state. |
| `--wui-button-join-bordercolor-danger-out` | Border color of joined `danger` buttons, in normal state. |
| `--wui-button-join-bordercolor-danger-over` | Border color of joined `danger` buttons, in hover/focus state. |
| `--wui-button-join-bgcolor-out` | Background color of joined buttons without `submit` or `danger` style (and of `submit`/`danger` buttons with `outlined`), in normal state. |
| `--wui-button-join-bgcolor-over` | Background color of joined buttons without `submit` or `danger` style, in hover/focus state. |
| `--wui-button-join-bgcolor-selected` | Background color of joined buttons without `submit` or `danger` style, in selected state. |
| `--wui-button-join-bgcolor-disabled` | Background color of joined buttons without `submit` or `danger` style, in disabled state. |
| `--wui-button-join-separatorcolor-out` | Color of the separator between joined buttons. |
| `--wui-button-join-separatorcolor-over` | Color of the separator next to a joined button in hover/focus state; the separator spans the full height. |
| `--wui-button-join-separatorcolor-selected` | Color of the separators of a selected joined button (on both sides); the separator spans the full height. |
| `--wui-button-join-separatorcolor-disabled` | Color of the separator to the right of a disabled joined button. |
| `--wui-button-join-separator-verticalmargin` | Top and bottom margin of the separator between joined buttons. |
| `--wui-button-icon-float-horizontalpadding`           | Padding of the floating icons in the button. |
| `--wui-button-mobile-default-minwidth`      | Minimum width of the default button in mobile mode (screen width less than 768px). |
| `--wui-button-mobile-default-height`        | Height of the default button in mobile mode (screen width less than 768px). |
| `--wui-button-mobile-default-textsize`      | Text size of the default button in mobile mode. |
| `--wui-button-mobile-submit-minwidth`       | Minimum width of the submit button in mobile mode (screen width less than 768px). |
| `--wui-button-mobile-submit-height`         | Height of the submit button in mobile mode (screen width less than 768px). |
| `--wui-button-mobile-submit-textsize`       | Text size of the submit button in mobile mode. |
| `--wui-button-mobile-icon-float-horizontalpadding`    | Padding of the floating icons in the button in mobile mode (screen width less than 768px). |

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
	align-items: center;
	gap: 10px;
}

.my-button {
	margin: 20px;
}

.output {
	font-family: monospace;
}
```

HTML head:

```html
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/icon/wui-icon-0.16.root.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/icon/wui-icon-0.16.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/button/wui-button-0.18.root.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/button/wui-button-0.18.css">
<script type="text/javascript" src="/libraries/wui-js/main/button/wui-button-0.18.js"></script>
```

HTML code:

```html
<nav>
	<button class="wui-button my-button button1"></button>
	<button class="wui-button my-button button2"></button>
	<div class="output"></div>
</nav>
```

JS code:

```js
const init = () => {
	const output = document.body.querySelector(".output");
	const button1 = new WUIButton({
		selector: ".wui-button.button1",
		//iconClass: null,
		//iconImage: null,
		//text: "button 1",
		//textClass: null,
		//textData: null,
		//submit: false,
		//danger: false,
		//outlined: false,
		//flat: false,
		//join: false,
		//selectable: false,
		//locked: false,
		//enabled: true,
		onClick: (selected) => {
			output.textContent = "Click button 1";
		},
		onDblClick: (selected) => {
			output.textContent = "Double-Click button 1";
		}
	});
	const button2 = new WUIButton({
		selector: ".wui-button.button2",
		//iconClass: "wui-icon float-left mappointer-fill",
		//text: "button 2",
		//submit: true,
		onClick: (selected) => {
			output.textContent = "Click button 2";
		},
		onDblClick: (selected) => {
			output.textContent = "Double-Click button 2";
		}
	});
	button1.init();
	button2.init();
}

window.addEventListener("DOMContentLoaded", init);
```

> [!IMPORTANT]
> If the selector defines an element that is not of type `HTMLButtonElement`, the object will not be initialized.

> [!TIP]
> You can check this working example at the link: [http://docs.wuijs.dev/pages/docs/home/?id=wuijs-demos-main-button-basic&lang=en](http://docs.wuijs.dev/pages/docs/home/?id=wuijs-demos-main-button-basic&lang=en).
