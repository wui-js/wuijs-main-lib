[English](wui-menubar-en.md) | [Español](wui-menubar-es.md)

[wuijs-main-lib](../../README-en.md)

# WUIMenubar

Version: `0.12`

Component for the implementation of menu bars.

## Sources

| Type | File |
|:----:| ---- |
| JS   | [src/wui-js/main/menubar/wui-menubar-0.12.js](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/menubar/wui-menubar-0.12.js) |
| CSS  | [src/wui-js/main/menubar/wui-menubar-0.12.css](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/menubar/wui-menubar-0.12.css) |
| CSS  | [src/wui-js/main/menubar/wui-menubar-0.12.root.css](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/menubar/wui-menubar-0.12.root.css) |

## Constructor

| Type       | Description |
| ---------- | ----------- |
| WUIMenubar | `WUIMenubar([properties])`<br><br>Arguments:<br>**• properties:** `object` *optional* |

## Properties

| Property            | Type       | Default value.   | Description |
| ------------------- | ---------- | ---------------- | ----------- |
| selector            | `string`   | `".wui-menubar"` | (get/set)<br><br>CSS selector that defines the HTML element that will be converted into the object. If more than one element matches the selector, only the first match will be included. |
| centered            | `boolean`  | `true`           | (get/set)<br><br>Defines whether the `"center"` position buttons are displayed vertically centered. It only applies to the bar; the submenu list is always aligned to the top. |
| compacted           | `boolean`  | `false`          | (get/set)<br><br>Defines whether the menu is displayed in a compact format. |
| barMode             | `string`   | `"collapsed"`    | (get/set)<br><br>Defines the main bar mode: `"collapsed"` displays it collapsed (`60px`), with icons and tooltips; `"expanded"` displays it expanded (`200px`), with the text always visible; `"autoexpand"` displays it collapsed at rest and expanded while the pointer or focus is over the menu. It has no effect in mobile mode (when the screen width is less than `768px`). It is applied in `init()`; the element receives the `expanded` or `autoexpand` class. |
| submenuMode         | `string`   | `"panel"`        | (get/set)<br><br>Defines where nested options are displayed: `"panel"` displays them in the submenu; `"inner"` displays them in the bar, under their button, as collapsible groups, in desktop mode (screen width greater than or equal to `768px`); `"quickpanel"` and `"smallpanel"` display in desktop mode a compact panel, without header or close button, over the bar next to its edge and vertically aligned with the button that opens it without leaving the bar, with a height based on its content (options and separators) plus margins and a width of the widest option plus margins, capped at the width of the normal panel (texts that exceed it are cut with an ellipsis), which closes when the pointer (mouse) leaves the menu. `"quickpanel"` opens when the pointer (mouse) hovers over a first-level button with `options`, closes when moving to a button without `options` and in the bar shows the tooltip only on buttons without `options`; `"smallpanel"` opens on click, like `"panel"`, and shows the tooltip only while the panel is closed. In mobile mode `"quickpanel"` and `"smallpanel"` behave like `"panel"` and `"inner"` always uses the submenu. It is applied in `init()`; with `"inner"`, `"quickpanel"` or `"smallpanel"` the element receives the `inner-submenu`, `quickpanel-submenu` or `smallpanel-submenu` class, respectively. |
| submenuReselect     | `boolean`  | `false`          | (get/set)<br><br>Defines whether the submenu of a first-level button with `options` opens only when the button is pressed while already selected; with `true`, the first press only selects it and runs its `onClick`. It does not apply with `submenuMode: "quickpanel"` in desktop mode. |
| autoSeparation      | `boolean`  | `false`          | (get/set)<br><br>Defines whether an automatic separator line is drawn between the `top`, `center` and `bottom` sections of the menu bar. It only applies in desktop mode; in mobile mode it is not shown. |
| nowrapTooltips      | `boolean`  | `false`          | (get/set)<br><br>Defines whether button tooltips keep their text on a single line (`white-space: nowrap`) instead of wrapping to fit their content width. |
| options             | `array`    | `[]`             | (get/set)<br><br>List of menu buttons, as defined by **Button Options**. |
| onClick             | `function` | `null`           | (get/set)<br><br>Function run when a button is clicked. The function receives as parameters:<br><br>**• id:** `string`, unique button identifier.<br>**• enabled:** `boolean`, enabled state of the button.<br>**• option:** `object`, copy of the button option with its current state (`selected`, `parentId`), without its functions; changing it does not alter the menu. |
| onSelect            | `function` | `null`           | (get/set)<br><br>Function run when a button with the `selectable` property is selected. The function receives as parameters:<br><br>**• id:** `string`, unique button identifier.<br>**• enabled:** `boolean`, enabled state of the button.<br>**• option:** `object`, copy of the button option with its current state (`selected`, `parentId`), without its functions; changing it does not alter the menu. |
| onOpen              | `function` | `null`           | (get/set)<br><br>Function run when the submenu opens. The function receives as parameters:<br><br>**• id:** `string`, unique identifier of the submenu's parent button. |

## Button Options

| Property     | Type       | Default value | Description |
| ------------ | ---------- | ------------- | ----------- |
| id           | `string`   | `undefined`   | Unique button identifier. |
| iconImage    | `string`   | `undefined`   | URL of the image associated with the menu button. |
| iconClass    | `string`   | `undefined`   | CSS styles that define the menu button icon. This option can optionally be used with the [WUIIcon](../icon/wui-icon-en.md) library by using the `wui-icon` style in conjunction with a specific icon style. |
| label        | `string`   | `""`          | Label text associated with the menu button. |
| radio    | `boolean`  | `true`        | Defines whether the button behaves like a radio mode button. |
| selectable   | `boolean`  | `true`        | Defines whether the button is selectable. |
| hoverable    | `boolean`  | `true`        | Defines whether the button reacts to the `hover` event. |
| tooltipable  | `boolean`  | `true`        | Defines whether the button displays a tooltip when collapsed and the screen width is greater than or equal to `768px`. |
| selected     | `boolean`  | `false`       | Defines whether the button is selected. |
| enabled      | `boolean`  | `true`        | Defines whether the button is enabled. |
| position     | `string`   | `"center"`    | Position of the button in the menu bar: `"top"` (upper part), `"center"` (middle part) or `"bottom"` (lower part). In mobile mode (when the screen width is less than `768px`) the buttons are displayed in that order, from left to right. Only applies to the first-level buttons of `options`. |
| mobile       | `boolean`  | `true`        | Defines whether the button is visible in mobile mode (when the screen width is less than `768px`). Only applies to the first-level buttons of `options`. |
| separator    | `boolean`  | `false`       | Defines whether a separator line is drawn before the button (`separator` class, color `--wui-menubar-separation-bordercolor`). It applies in the submenu, in the groups of `submenuMode: "inner"` and in the bar in desktop mode; in the bar in mobile mode it is not shown. |
| options      | `array`    | `[]`          | Submenu buttons the button opens, with this same option structure. The submenu header always shows an x to close it; in mobile mode its height fits the content, up to the top margin. In the submenu (or in the bar with `submenuMode: "inner"`), children with `options` are displayed as collapsible groups with a chevron, closed by default; pressing them opens or closes the group, without selecting them or running `onClick`. |
| onClick      | `function` | `null`        | Function run when the button is clicked, with the same parameters as the `onClick` property. If defined, this option takes precedence over the `onClick` property. |

## Methods

| Method           | Return type   | Description |
| ---------------- | ------------- | ----------- |
| getElement       | `HTMLElement` | `getElement()`<br><br>Returns the HTML container element of the object. |
| getSubmenu       | `HTMLElement` | `getSubmenu()`<br><br>Returns the HTML element of the object's submenu. |
| getOption        | `object`      | `getOption(id)`<br><br>Arguments:<br>**• id:** `string`, unique button identifier.<br><br>Returns the menu button options object according to the unique button identifier passed as argument, or `null` if it does not exist. |
| init             | `void`        | `init()`<br><br>Initializes the object. |
| addOption        | `void`        | `addOption(option[, parentId])`<br><br>Arguments:<br>**• option:** `object`, button options, as defined by **Button Options**.<br>**• parentId:** `string` *optional*, identifier of the button whose submenu receives the option. Without it, the button is added to the bar.<br><br>Adds a menu button. |
| removeOption     | `void`        | `removeOption(id)`<br><br>Arguments:<br>**• id:** `string`, unique button identifier.<br><br>Removes the button and its submenu, from the bar or from the submenu where it is. |
| selectOption     | `void`        | `selectOption(id[, selected[, runCallback]])`<br><br>Arguments:<br>**• id:** `string`, unique button identifier.<br>**• selected:** `boolean`, button selection state. The default value is `true`. <br>**• runCallback:** `boolean`, run the `onClick` and `onSelect` callbacks. The default value is `true`.<br><br>Select or unselect a menu button. |
| enableOption     | `void`        | `enableOption(id[, enabled])`<br><br>Arguments:<br>**• id:** `string`, unique button identifier.<br>**• enabled:** `boolean`, button enable state. The default value is `true`.<br><br>Enables or disables a menu button. |
| setPhoto         | `void`        | `setPhoto(id[, src])`<br><br>Arguments:<br>**• id:** `string`, unique button identifier.<br>**• src:** `string`, image source. The default value is `""`.<br><br>Upload an image above a button icon. |
| setBubble        | `void`        | `setBubble(id, number)`<br><br>Arguments:<br>**• id:** `string`, unique button identifier.<br>**• number:** `number`, number that will appear in the bubble. The value `0` hides the bubble. |
| close            | `void`        | `close()`<br><br>Close the submenu if it is open. |
| destroy          | `void`        | `destroy()`<br><br>Destroyer. |

## v0.11 Compatibility

The version `0.11` properties are kept as aliases of `options`, including in the constructor.
They are deprecated and may be removed in a future version.

| `0.11` name   | Current equivalent |
| ------------- | ------------------ |
| topOptions    | `options` buttons with `position: "top"`. When assigned, `mobile: false` is set on those that do not define it. |
| mainOptions   | `options` buttons with `position: "center"`. |
| bottomOptions | `options` buttons with `position: "bottom"`. When assigned, `mobile: false` is set on those that do not define it. |

## CSS Variables

| Variable                                          | Description                                                                                                                                                                                                                                           |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--wui-menubar-shadow`                            | Shadow (`box-shadow`) of the menu and submenu bars.                                                                                                                                                                                                   |
| `--wui-menubar-margin`                            | Outer margin of the menu bar relative to the window edges. With `0px` (with a unit; a unitless `0` invalidates the calculations that use it) the bar is flush with the edges, without rounding and without a border on the sides touching the screen. |
| `--wui-menubar-bar-borderradius`                  | Border radius for the main menu bar. With `--wui-menubar-margin` at `0px` the bar radius is `0`.                                                                                                                                                      |
| `--wui-menubar-bar-bordercolor`                   | Border color of the main menu bar.                                                                                                                                                                                                                    |
| `--wui-menubar-bar-bgcolor-top`                   | Top background color of the main bar (used in gradient).                                                                                                                                                                                              |
| `--wui-menubar-bar-bgcolor-bottom`                | Bottom background color of the main bar (used in gradient).                                                                                                                                                                                           |
| `--wui-menubar-bar-button-borderradius`           | Border radius for the main bar buttons.                                                                                                                                                                                                               |
| `--wui-menubar-bar-button-bgcolor-out`            | Background color of main bar buttons in normal state.                                                                                                                                                                                                 |
| `--wui-menubar-bar-button-bgcolor-over`           | Background color of main bar buttons in hover/focus state.                                                                                                                                                                                            |
| `--wui-menubar-bar-button-bgcolor-selected`       | Background color of main bar buttons in selected state.                                                                                                                                                                                               |
| `--wui-menubar-bar-button-bgcolor-disabled`       | Background color of main bar buttons in disabled state.                                                                                                                                                                                               |
| `--wui-menubar-bar-button-iconsize`               | Icon size for main bar buttons.                                                                                                                                                                                                                       |
| `--wui-menubar-bar-button-iconcolor-out`          | Icon color of main bar buttons in normal state.                                                                                                                                                                                                       |
| `--wui-menubar-bar-button-iconcolor-over`         | Icon color of main bar buttons in hover/focus state.                                                                                                                                                                                                  |
| `--wui-menubar-bar-button-iconcolor-selected`     | Icon color of main bar buttons in selected state.                                                                                                                                                                                                     |
| `--wui-menubar-bar-button-iconcolor-disabled`     | Icon color of main bar buttons in disabled state.                                                                                                                                                                                                     |
| `--wui-menubar-bar-button-textcolor-out`          | Text color of main bar buttons in normal state.                                                                                                                                                                                                       |
| `--wui-menubar-bar-button-textcolor-over`         | Text color of main bar buttons in hover/focus state.                                                                                                                                                                                                  |
| `--wui-menubar-bar-button-textcolor-selected`     | Text color of main bar buttons in selected state.                                                                                                                                                                                                     |
| `--wui-menubar-bar-button-textcolor-disabled`     | Text color of main bar buttons in disabled state.                                                                                                                                                                                                     |
| `--wui-menubar-separation-bordercolor`            | Color of the separator line between menu bar sections.                                                                                                                                                                                                |
| `--wui-menubar-opener-iconsize`                   | Icon size of the submenu opener button.                                                                                                                                                                                                               |
| `--wui-menubar-opener-openicon-src`               | Source for the submenu open icon<br>(format: `url()` or `none` for the default source).                                                                                                                                                               |
| `--wui-menubar-close-bgcolor`                     | Background color of the submenu close button.                                                                                                                                                                                                         |
| `--wui-menubar-close-iconcolor`                   | Icon color of the submenu close button.                                                                                                                                                                                                               |
| `--wui-menubar-closeicon-src`                     | Source for the submenu close button icon<br>(format: `url()` or `none` for the default source).                                                                                                                                                       |
| `--wui-menubar-submenu-opener-openicon-src`       | Source for the submenu closed-group icon<br>(format: `url()` or `none` for the default source).                                                                                                                                                       |
| `--wui-menubar-submenu-opener-closeicon-src`      | Source for the submenu open-group icon<br>(format: `url()` or `none` for the default source).                                                                                                                                                         |
| `--wui-menubar-submenu-borderradius`              | Border radius for the submenu.                                                                                                                                                                                                                        |
| `--wui-menubar-submenu-bordercolor`               | Border color of the submenu.                                                                                                                                                                                                                          |
| `--wui-menubar-submenu-bgcolor`                   | Background color of the submenu.                                                                                                                                                                                                                      |
| `--wui-menubar-submenu-button-borderradius`       | Border radius for submenu buttons.                                                                                                                                                                                                                    |
| `--wui-menubar-submenu-button-bgcolor-out`        | Background color of submenu buttons in normal state.                                                                                                                                                                                                  |
| `--wui-menubar-submenu-button-bgcolor-over`       | Background color of submenu buttons in hover/focus state.                                                                                                                                                                                             |
| `--wui-menubar-submenu-button-bgcolor-selected`   | Background color of submenu buttons in selected state.                                                                                                                                                                                                |
| `--wui-menubar-submenu-button-bgcolor-disabled`   | Background color of submenu buttons in disabled state.                                                                                                                                                                                                |
| `--wui-menubar-submenu-button-iconsize`           | Icon size for submenu buttons.                                                                                                                                                                                                                        |
| `--wui-menubar-submenu-button-iconcolor-out`      | Icon color of submenu buttons in normal state.                                                                                                                                                                                                        |
| `--wui-menubar-submenu-button-iconcolor-over`     | Icon color of submenu buttons in hover/focus state.                                                                                                                                                                                                   |
| `--wui-menubar-submenu-button-iconcolor-selected` | Icon color of submenu buttons in selected state.                                                                                                                                                                                                      |
| `--wui-menubar-submenu-button-iconcolor-disabled` | Icon color of submenu buttons in disabled state.                                                                                                                                                                                                      |
| `--wui-menubar-submenu-button-textcolor-out`      | Text color of submenu buttons in normal state.                                                                                                                                                                                                        |
| `--wui-menubar-submenu-button-textcolor-over`     | Text color of submenu buttons in hover/focus state.                                                                                                                                                                                                   |
| `--wui-menubar-submenu-button-textcolor-selected` | Text color of submenu buttons in selected state.                                                                                                                                                                                                      |
| `--wui-menubar-submenu-button-textcolor-disabled` | Text color of submenu buttons in disabled state.                                                                                                                                                                                                      |
| `--wui-menubar-submenu-button-textsize`           | Text size of submenu buttons.                                                                                                                                                                                                                         |
| `--wui-menubar-button-textsize`                   | Text size of the bar and submenu buttons.                                                                                                                                                                                                             |
| `--wui-menubar-tooltip-bgcolor`                   | Background color of the tooltip that appears when hovering over a collapsed button (desktop only).                                                                                                                                                    |
| `--wui-menubar-tooltip-textcolor`                 | Text color of the tooltip.                                                                                                                                                                                                                            |
| `--wui-menubar-tooltip-textsize`                  | Text size of the buttons tooltip.                                                                                                                                                                                                                     |
| `--wui-menubar-bubble-bgcolor`                    | Background color of the notification bubble on buttons.                                                                                                                                                                                               |
| `--wui-menubar-bubble-textcolor`                  | Text color of the notification bubble.                                                                                                                                                                                                                |
| `--wui-menubar-bubble-textsize`                   | Text size of the notification bubble.                                                                                                                                                                                                                 |
| `--wui-menubar-mobile-bar-height`                 | Height of the main menu bar in mobile mode.                                                                                                                                                                                                           |
| `--wui-menubar-mobile-bar-borderradius`           | Corner radius of the main menu bar in mobile mode. With `--wui-menubar-margin` at `0px` the bar radius is `0`.                                                                                                                                        |
| `--wui-menubar-mobile-bar-bgcolor-top`            | Top background color of the main menu bar in mobile mode (used in gradient).                                                                                                                                                                          |
| `--wui-menubar-mobile-bar-bgcolor-bottom`         | Bottom background color of the main menu bar in mobile mode (used in gradient).                                                                                                                                                                       |
| `--wui-menubar-mobile-bar-button-width`           | Width of the main menu bar buttons in mobile mode.                                                                                                                                                                                                    |
| `--wui-menubar-mobile-bar-button-height`          | Height of the main menu bar buttons in mobile mode. Its difference with `--wui-menubar-mobile-bar-height` sets the horizontal margin of the bar.                                                                                                      |
| `--wui-menubar-mobile-bar-button-borderradius`    | Corner radius of the main menu bar buttons in mobile mode.                                                                                                                                                                                            |
| `--wui-menubar-mobile-bar-filter`                 | Backdrop filter (`backdrop-filter`) of the main menu bar in mobile mode.                                                                                                                                                                              |
| `--wui-menubar-mobile-submenu-button-textsize`    | Text size of submenu buttons in mobile mode.                                                                                                                                                                                                          |

## Implementation

CSS code:

```css
html,
body {
	height: 100%;
	margin: 0;
	padding: 0;
}

body {
	font-family: Arial, Helvetica, Verdana, sans-serif;
	font-size: 14px;
}

.output {
	position: absolute;
	top: 10px;
	left: 10px;
	right: 10px;
	text-align: right;
	font-family: monospace;
}

@media screen and (max-width: 767px) {
	.output {
		text-align: center;
	}
}
```

HTML head:

```html
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/icon/wui-icon-0.16.root.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/icon/wui-icon-0.16.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/menubar/wui-menubar-0.12.root.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/menubar/wui-menubar-0.12.css">
<script type="text/javascript" src="/libraries/wui-js/main/menubar/wui-menubar-0.12.js"></script>
```

HTML code:

```html
<div class="wui-menubar my-menubar"></div>
<div class="output"></div>
```

JS code:

```js
const init = () => {
	const output = document.body.querySelector(".output");
	const menubar = new WUIMenubar({
		selector: ".wui-menubar.my-menubar",
		centered: false,
		//compacted: false,
		//barMode: "collapsed",
		autoSeparation: true,
		//nowrapTooltips: false,
		options: [{
			id: "logo",
			iconImage: "https://wuijs.dev/Images/Logo/wuijs-isotype-color.svg",
			label: "WUI /JS Lib",
			tooltipable: false,
			selectable: false,
			position: "top",
			mobile: false
		}, {
			id: "zones",
			iconClass: "wui-icon home-fill",
			label: "Home",
			selected: true
		}, {
			id: "settings",
			iconClass: "wui-icon gear-fill",
			label: "Settings",
			selectable: false
		}, {
			id: "tools",
			iconClass: "wui-icon pencil-fill",
			label: "Tools",
			options: [{
				id: "users",
				iconClass: "wui-icon palette-fill",
				label: "Colors"
			}, {
				id: "zoomin",
				iconClass: "wui-icon zoomin-line",
				label: "Zoom in"
			}, {
				id: "zoomout",
				iconClass: "wui-icon zoomout-line",
				label: "Zoom out"
			}, {
				id: "images",
				iconClass: "wui-icon image-fill",
				label: "Images"
			}]
		}, {
			id: "account",
			iconClass: "wui-icon person-circle-fill",
			photoImage: "",
			label: "Account",
			selectable: false
		}, {
			id: "notifications",
			iconClass: "wui-icon bell-fill",
			label: "Notifications",
			radio: false
		}, {
			id: "logout",
			iconClass: "wui-icon logout-line",
			label: "Logout",
			selectable: false,
			position: "bottom",
			mobile: false
		}],
		onClick: (id) => {
			output.textContent = `Click - id button: "${id}"`;
		},
		onSelect: (id) => {
			output.textContent = `Select - id button: "${id}"`;
		}
	});
	menubar.init();
}

window.addEventListener("DOMContentLoaded", init);
```

> [!IMPORTANT]
> If the selector defines an element that is not of type `HTMLDivElement`, the object will not be initialized.

> [!TIP]
> You can check this working example at the link: [http://docs.wuijs.dev/pages/docs/home/?id=wuijs-demos-main-menubar-submenu&lang=en](http://docs.wuijs.dev/pages/docs/home/?id=wuijs-demos-main-menubar-submenu&lang=en).
