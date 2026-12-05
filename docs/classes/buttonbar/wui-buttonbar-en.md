[English](wui-buttonbar-en.md) | [Español](wui-buttonbar-es.md)

[wuijs-main-lib](../../README-en.md)

# WUIButtonbar

Version: `0.1`

Component for the implementation of bars of joined or separated buttons, with single or multiple selection,
based on the HTML element `<button>`.

## Sources

| Type | File |
|:----:| ------- |
| JS   | [src/wui-js/main/buttonbar/wui-buttonbar-0.1.js](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/buttonbar/wui-buttonbar-0.1.js) |
| CSS  | [src/wui-js/main/buttonbar/wui-buttonbar-0.1.css](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/buttonbar/wui-buttonbar-0.1.css) |
| CSS  | [src/wui-js/main/buttonbar/wui-buttonbar-0.1.root.css](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/buttonbar/wui-buttonbar-0.1.root.css) |

## Constructor

| Type         | Description |
| ------------ | ----------- |
| WUIButtonbar | `WUIButtonbar([properties])`<br><br>Parameters:<br>**• properties:** `object` *optional* |

## Properties

| Property | Type       | Default value      | Description |
| -------- | ---------- | ------------------ | ----------- |
| selector | `string`   | `".wui-buttonbar"` | (get/set)<br><br>CSS selector that defines the HTML element containing the bar. If more than one element matches the selector, only the first match is included. |
| buttons  | `array`    | `[]`               | (get/set)<br><br>List of the bar buttons, as defined in **Button Options**. Each button is built as a `<button>` element when `init()` is called. |
| flat     | `boolean`  | `false`            | (get/set)<br><br>When `true`, adds the CSS class `flat` to the bar and removes the shadow of the bar and the buttons. It can be changed after `init()`. |
| join     | `boolean`  | `true`             | (get/set)<br><br>When `true`, adds the CSS class `join` to the bar: the buttons are drawn together inside the border, background and shadow of the bar, with a separator between each pair. When `false`, the buttons are separated by `--wui-buttonbar-button-margin` and each one takes the border, radius, background and shadow of the bar. It can be changed after `init()`. |
| radio    | `boolean`  | `true`             | (get/set)<br><br>Defines whether the selection of the buttons is exclusive (radio mode). When `true`, selecting a button unselects the others, and a click on the selected button keeps it selected. When `false`, each button is selected independently and each click toggles its selection. |
| onClick  | `function` | `null`             | (get/set)<br><br>Function run when a button that does not define its own `onClick` option is pressed. The function receives as parameters:<br><br>**• index:** `number`, position of the button in `buttons`.<br>**• selected:** `boolean`, selection state of the button. If the button is not selectable, the parameter will be `null`.<br>**• options:** `object`, options of the button. |
| onDblClick | `function` | `null`             | (get/set)<br><br>Function run when a button that does not define its own `onDblClick` option is double-clicked. It receives the same parameters as `onClick`. A double click runs first the two clicks that compose it. |

## Button Options

| Property   | Type       | Default value | Description |
| ---------- | ---------- | ------------- | ----------- |
| iconClass  | `string`   | `undefined`   | CSS class of the icon `<div>` element, rendered before the `<span>`. It can be used with the [WUIIcon](../icon/wui-icon-en.md) library through the `wui-icon` style and the icon style. It takes precedence over `iconImage`. |
| iconImage  | `string`   | `undefined`   | URL of the icon image, rendered as `<img>` before the `<span>`. Used only when `iconClass` is not defined. |
| text       | `string`   | `""`          | Text or HTML content of the button `<span>` element. |
| textClass  | `string`   | `undefined`   | CSS class of the button `<span>` element. |
| textData   | `object`   | `undefined`   | Key-value pairs added as `data-*` attributes to the `<span>` element. Example: `{ key: "core.buttons.save" }` generates `data-key="core.buttons.save"`. |
| selectable | `boolean`  | `false`       | Defines whether the button is selectable. Adds the CSS class `selectable` to the button; the selected button also gets the `selected` class. |
| selected   | `boolean`  | `false`       | Defines whether the button starts selected. Requires `selectable: true`; with `radio: true` only the first one is taken. |
| enabled    | `boolean`  | `true`        | Defines whether the button is enabled. A disabled button gets the `disabled` attribute. |
| hidden     | `boolean`  | `false`       | Defines whether the button is hidden. A hidden button is removed from the container and keeps its selection and enabled state. |
| onClick    | `function` | `undefined`   | Function run when the button is pressed, with the same parameters as the `onClick` property. If defined, it takes precedence over the `onClick` property. |
| onDblClick | `function` | `undefined`   | Function run when the button is double-clicked, with the same parameters as the `onClick` property. If defined, it takes precedence over the `onDblClick` property. |

## Methods

| Method       | Return type   | Description |
| ------------ | ------------- | ----------- |
| getElement   | `HTMLElement` | `getElement()`<br><br>Returns the HTML element containing the bar. |
| getButton    | `HTMLElement` | `getButton(index)`<br><br>Parameters:<br>**• index:** `number`<br><br>Returns the `<button>` element at position `index`, or `null` if it does not exist. |
| getSelected  | `array`       | `getSelected()`<br><br>Returns the positions of the selected buttons. |
| init         | `void`        | `init()`<br><br>Initializes the object: empties the container and builds the buttons of `buttons`. |
| selectButton | `void`        | `selectButton(index[, selected[, runCallback]])`<br><br>Parameters:<br>**• index:** `number`<br>**• selected:** `boolean` *optional*, default value: `true`<br>**• runCallback:** `boolean` *optional*, default value: `true`<br><br>Selects or unselects the button at position `index`, if it is selectable and enabled. With `radio: true`, selecting a button unselects the others. If `runCallback` is `true`, runs the `onClick` function that applies to the button. |
| enableButton | `void`        | `enableButton(index[, enabled])`<br><br>Parameters:<br>**• index:** `number`<br>**• enabled:** `boolean` *optional*, default value: `true`<br><br>Enables or disables the button at position `index`. |
| hiddenButton | `void`        | `hiddenButton(index[, hidden])`<br><br>Parameters:<br>**• index:** `number`<br>**• hidden:** `boolean` *optional*, default value: `true`<br><br>Hides or shows the button at position `index`. When hidden it is removed from the container; when shown it returns to its position in `buttons`, so the separators and the joining of the bar are computed only over the visible buttons. |
| destroy      | `void`        | `destroy()`<br><br>Destructor. |

## CSS Variables

| Variable                                          | Description |
| ------------------------------------------------- | ----------- |
| `--wui-buttonbar-shadow`                          | Shadow (`box-shadow`) of the bar with `join: true`, or of each button with `join: false`. |
| `--wui-buttonbar-borderradius`                    | Corner radius of the bar with `join: true`, or of each button with `join: false` (`9999px` draws a capsule at any height). |
| `--wui-buttonbar-bordercolor`                     | Border color of the bar with `join: true`, or of each button with `join: false`. |
| `--wui-buttonbar-borderwidth`                     | Border width of the bar with `join: true`, or of each button with `join: false`. |
| `--wui-buttonbar-bgcolor`                         | Background color of the bar with `join: true`, or of each button with `join: false`, under the button state color. |
| `--wui-buttonbar-padding`                         | Space between the bar border and the buttons with `join: true`. |
| `--wui-buttonbar-button-margin`                   | Gap between buttons with `join: false`. |
| `--wui-buttonbar-button-minwidth`                 | Minimum width of the buttons. |
| `--wui-buttonbar-button-height`                   | Height of the buttons. |
| `--wui-buttonbar-button-borderradius`             | Corner radius of the buttons with `join: true`; it shapes the selected button. |
| `--wui-buttonbar-button-horizontalpadding`        | Horizontal padding of the buttons. |
| `--wui-buttonbar-button-shadow-selected`          | Shadow of the selected button with `join: true` and `flat: false`. |
| `--wui-buttonbar-button-bgcolor-out`              | Background color of the buttons in normal state. |
| `--wui-buttonbar-button-bgcolor-over`             | Background color of the buttons in hover state. |
| `--wui-buttonbar-button-bgcolor-selected`         | Background color of the buttons in selected state. |
| `--wui-buttonbar-button-bgcolor-disabled`         | Background color of the buttons in disabled state. |
| `--wui-buttonbar-button-iconsize`                 | Icon size of the buttons. The `<div>` icon takes the text color as its background color, for icons defined with a mask (`mask`). |
| `--wui-buttonbar-button-textcolor-out`            | Text color of the buttons in normal state. |
| `--wui-buttonbar-button-textcolor-over`           | Text color of the buttons in hover state. |
| `--wui-buttonbar-button-textcolor-selected`       | Text color of the buttons in selected state. |
| `--wui-buttonbar-button-textcolor-disabled`       | Text color of the buttons in disabled state. |
| `--wui-buttonbar-button-textsize`                 | Text size of the buttons. |
| `--wui-buttonbar-button-separatorcolor-out`       | Color of the separator between buttons with `join: true`. |
| `--wui-buttonbar-button-separatorcolor-selected`  | Color of the separators on both sides of a selected button or one in hover/focus state. |
| `--wui-buttonbar-button-separatorcolor-disabled`  | Color of the separator to the right of a disabled button. |
| `--wui-buttonbar-button-separator-verticalmargin` | Top and bottom margin of the separator between buttons. |
| `--wui-buttonbar-mobile-button-minwidth`          | Minimum width of the buttons in mobile mode (screen width less than 768px). |
| `--wui-buttonbar-mobile-button-height`            | Height of the buttons in mobile mode (screen width less than 768px). |
| `--wui-buttonbar-mobile-button-textsize`          | Text size of the buttons in mobile mode. |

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
	margin: 20px;
	flex-direction: column;
	align-items: flex-start;
	gap: 20px;
}

.output {
	font-family: monospace;
}
```

HTML head:

```html
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/icon/wui-icon-0.16.root.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/icon/wui-icon-0.16.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/buttonbar/wui-buttonbar-0.1.root.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/buttonbar/wui-buttonbar-0.1.css">
<script type="text/javascript" src="/libraries/wui-js/main/buttonbar/wui-buttonbar-0.1.js"></script>
```

HTML code:

```html
<nav>
	<div class="wui-buttonbar my-buttonbar buttonbar1"></div>
	<div class="wui-buttonbar my-buttonbar buttonbar2"></div>
	<div class="output"></div>
</nav>
```

JS code:

```js
const init = () => {
	const output = document.body.querySelector(".output");
	const buttonbar1 = new WUIButtonbar({
		selector: ".wui-buttonbar.buttonbar1",
		buttons: [
			{ text: "Day", selectable: true, selected: true },
			{ text: "Week", selectable: true },
			{ text: "Month", selectable: true },
			{ text: "Year", selectable: true, enabled: false }
		],
		//flat: false,
		//join: true,
		//radio: true,
		onClick: (index, selected, options) => {
			output.textContent = `Click ${options.text}: ${selected}`;
		}
	});
	const buttonbar2 = new WUIButtonbar({
		selector: ".wui-buttonbar.buttonbar2",
		buttons: [
			{ iconClass: "wui-icon list-line", selectable: true },
			{ iconClass: "wui-icon calendar-week-line", selectable: true },
			{ iconClass: "wui-icon map-line", text: "Map", onClick: () => {
				output.textContent = "Click Map";
			} }
		],
		flat: true,
		join: false,
		radio: false,
		onClick: (index, selected) => {
			output.textContent = `Click ${index}: ${selected}`;
		}
	});
	buttonbar1.init();
	buttonbar2.init();
}

window.addEventListener("DOMContentLoaded", init);
```

> [!TIP]
> You can check this working example at the link: [http://docs.wuijs.dev/pages/docs/home/?id=wuijs-demos-main-buttonbar-basic&lang=en](http://docs.wuijs.dev/pages/docs/home/?id=wuijs-demos-main-buttonbar-basic&lang=en).
