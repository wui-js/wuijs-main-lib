> [!IMPORTANT]
> The GitHub account `@wuiproject` was migrated to `@wui-js` to match the name with the NPM account.

[English](https://github.com/wui-js/wuijs-main-lib/blob/main/docs/CHANGELOG-en.md) |
[Español](https://github.com/wui-js/wuijs-main-lib/blob/main/docs/CHANGELOG-es.md)
---

# Change Log

## [v0.18.1] - 2026-12-06

Features:

1. Updated the resource loader `wui.js`.
	- Added the WUIIcon class `0.17` in the `libraries["0.18.1"]` entry.
	- Added the WUITable class `0.16` in the `libraries["0.18.1"]` entry.
	- Added the WUIForm class `0.18` in the `libraries["0.18.1"]` entry.
2. Updated WUIIcon class version to `0.17`.
	- Added `passport-line` icon.
	- Added `passport-fill` icon.
	- Added `gender-line` icon.
	- Added `gender-female-line` icon.
	- Added `gender-male-line` icon.
	- Added `rings-line` icon.
	- Added `rings-fill` icon.
3. Updated WUITable class version to `0.16`.
	- Fixed the horizontal alignment of `wui-icon` elements in cells: with `align` `"center"` or `"right"` (on the table, the section or the column) the icon stayed on the left, because `text-align` does not move a block element. Added rules that apply automatic margins to the `wui-icon` in those cases.
4. Updated WUIForm class version to `0.18`.
	- Added the `class` property to `buildHtml` fields, which adds classes to the `.field` element.

## [v0.18.0] - 2026-12-05

Features:

1. Updated the resource loader `wui.js`.
	- Added the WUIIcon `0.16` class to the `libraries["0.18.0"]` entry.
	- Added the WUIButtonbar `0.1` class to the `libraries["0.18.0"]` entry.
2. Added the WUIButtonbar `0.1` class, a button bar based on the HTML element `<button>`, in the style of the macOS/iOS segmented controls. It does not depend on other classes.
	- It builds one `<button>` element per element of the `buttons` property, with the options `iconClass`, `iconImage`, `text`, `textClass`, `textData`, `selectable`, `selected`, `enabled`, `hidden`, `onClick` and `onDblClick`. Selectable buttons get the `selectable` class, and the selected one the `selected` class.
	- The `join` property (`true` by default) draws the buttons together inside the border, background and shadow of the bar, with a separator between each pair; with `false`, the buttons are separated by `--wui-buttonbar-button-margin` and each one takes the border, radius, background and shadow of the bar. The `flat` property removes the shadow.
	- The `radio` property (`true` by default) defines the selection: exclusive (radio mode), like a segmented control, or independent per button.
	- `onClick(index, selected, options)` and `onDblClick(index, selected, options)` run for the buttons without their own `onClick` or `onDblClick`; `selected` is `null` on non-selectable buttons. A double click runs first the two clicks that compose it.
	- Methods `getButton()`, `getSelected()`, `selectButton()`, `enableButton()` and `hiddenButton()`. A hidden button is removed from the container, so the separators and the joining of the bar are computed only over the visible buttons.
3. Updated WUIBody class version to `0.12`.
	- `import()` logs an error to the console if the target element does not exist, instead of failing when replacing its HTML.
	- The `import()` debug messages show the element `id` in single quotes.
4. Updated WUIScrolly class version to `0.10`.
	- The `rafThrottle()` function declared inside `init()` became the private method `#rafThrottle()`.
	- Applied the `js-0.2` §9 shorthand properties (`top` and `behavior`).
	- The height calculation of a section, repeated in `init()` and `goSection()`, moved to the private method `#getSectionHeight()`.
5. Updated WUIIcon class version to `0.16`.
	- Added `diagram-tree2-line` icon.
	- Added `diagram-tree2-fill` icon.
	- Added `diagram-tree3-line` icon.
	- Added `diagram-tree3-fill` icon.
	- Added `files-line` icon.
	- Added `files-fill` icon.
	- Added `box-line` icon.
	- Added `box-fill` icon.
	- Added `shield-exclamation-line` icon.
	- Added `shield-exclamation-fill` icon.
	- Added `api-fill` icon.
6. Updated WUIModal class version to `0.15`.
	- Changed the `z-index` of the `priority` class from `101` to `1000`.
	- A modal with `priority` opens with `z-index` `1001` regardless of the open modals; previously it stacked above the open modal with the highest `z-index`, like modals without priority.
	- The `rafThrottle()` function declared inside `init()` became the private method `#rafThrottle()`.
	- `#runTransition()` and `#cancelTransition()` moved before `#setStyle()`, following the `js-components` canonical order.
7. Updated WUISlider class version to `0.12`.
	- The `rafThrottle()` function declared inside `init()` became the private method `#rafThrottle()`.
	- Applied the `js-0.2` §9 shorthand properties (`slide`).
8. Updated WUIPaging class version to `0.14`.
	- Added the `addPage(options)` method, which appends a page with the `target`, `content` and `scroll` options, if no other page has the same `target`, and returns its index.
	- Each page's preparation (`selected`, `left` and `right` classes, and scroll tracking) moved to the private method `#preparePage()`, used by `init()` and `addPage()`.
	- Added the `removePage(target)` method, which removes a page; if it is the selected one, it first selects the previous one (or the next one if it is the first), and adjusts the current index and the history.
	- The `rafThrottle()` function declared inside `init()` became the private method `#rafThrottle()`.
9. Updated WUITabs class version to `0.9`.
	- Renamed the `layout` property to `tabsLayout`, with the values `"topbar"` (default) and `"bottombar"` instead of `"top"` and `"bottom"`, which add the class of the same name to the component instead of `top` or `bottom`. Added a compatibility alias with version `0.8` for the previous name and its values, including the constructor one.
	- Added the `tabsStyle` property (`"join"` by default), with the values `"join"` and `"strip"`, which adds the `join-tabs` or `strip-tabs` class to the component. The rounded corners are defined with `--wui-tabs-tab-borderradius`. It replaces the `fill`, `border` and `round` classes, which were removed.
	- The `"join"` style joins the selected tab to the body. The `"strip"` style places the tabs in a bar separated from the body, with a space between them, a transparent border except in hover or selected state, and a separator line on the right of each tab, except on the selected one, on the one before it and on the last one, in the style of the Safari tab bar. The bar has a background color, a horizontal margin, the same border radius as the tabs and a uniform padding equal to the tab margin, so the tabs are vertically centered and at the same distance from the ends.
	- Added the `enableTab()` method and the disabled state of tabs (`disabled` class): a disabled tab does not respond to clicks or to `select()`.
	- Added the CSS variables `--wui-tabs-tab-height` (`40px` by default) and `--wui-tabs-tab-margin` (`5px` by default), height and margin of the tabs, which replace the fixed values.
	- Added the CSS variable `--wui-tabs-tab-borderradius` (`10px` by default), which replaces the fixed radius of the tabs. With half of `--wui-tabs-tab-height` the tabs are rounded (previously a fixed `20px` in the rounded styles).
	- Added the CSS variables `--wui-tabs-tab-bordercolor-disabled`, `--wui-tabs-tab-bgcolor-disabled`, `--wui-tabs-tab-iconcolor-disabled` and `--wui-tabs-tab-textcolor-disabled`.
	- Added the CSS variables of the `"strip"` style: `--wui-tabs-tab-strip-bgcolor`, `--wui-tabs-tab-strip-horizontalmargin`, `--wui-tabs-tab-strip-horizontalgap`, `--wui-tabs-tab-strip-separatorcolor-out`, `--wui-tabs-tab-strip-separatorcolor-over`, `--wui-tabs-tab-strip-separatorcolor-disabled` and `--wui-tabs-tab-strip-separator-verticalmargin`.
10. Updated WUIMenubar class version to `0.12`.
	- Unified the `topOptions`, `mainOptions` and `bottomOptions` properties in the `options` property. Added a compatibility alias with version `0.11` for the previous names, including the constructor one: the buttons assigned with `topOptions` or `bottomOptions` get `mobile: false` when they do not define it, so they keep their mobile behavior.
	- Added the `position` button option, with the values `"top"`, `"center"` (default) and `"bottom"`, which places the button in the upper, middle or lower part of the bar. It only applies to the first-level buttons of `options`.
	- Added the `mobile` button option (`true` by default), which defines whether the button is visible in mobile mode. It only applies to the first-level buttons of `options`. In mobile mode the top and bottom buttons are no longer hidden: every button without `mobile: false` is shown, in top, center and bottom order, from left to right.
	- The `.top`, `.main` and `.bottom` elements of the bar were unified in `.main`. Each button gets the class of its position (`top`, `center` or `bottom`) and the `hidden-mobile` class when `mobile` is `false`; the CSS places them with `order` and automatic margins. The separators (`.separation.top` and `.separation.bottom`) are created inside `.main` only when there are buttons on both sides.
	- With `autoSeparation: false` and `centered: false`, the space between the top and center buttons is 5px (previously 15px, because of the padding of each block).
	- Removed the compatibility alias with version `0.10` (`topButtons`, `mainButtons`, `bottomButtons`, `getButtonOptions`, `selectButton` and `enableButton`).
	- Renamed the `radioMode` button option to `radio`, with the same behavior and the same name as the WUIButtonbar property.
	- Renamed the `buttons` button option, which defines the submenu, to `options`, with the same option structure.
	- Added the `addOption(option[, parentId])` method, which adds a button to the bar or to another button's submenu (in the bar, it shows it if it was empty and creates the matching separators), and `removeOption(id)`, which removes a button and its submenu (it removes the separators that are no longer needed and hides the bar if it becomes empty).
	- Renamed the private method `#addOption()`, which creates the button of an option without adding it, to `#buildButton()`, following `js-components` §7 [8].
	- The creation of an option button in the main bar (position, `hidden-mobile` class and placement), repeated in `init()` and `addOption()`, moved to the private method `#addButton()`, and the separators and the bar visibility to the private method `#refreshBar()`, used by `init()`, `addOption()` and `removeOption()`.
	- The submenu is always shown expanded, with its button labels, on desktop and mobile.
	- The submenu list is aligned to the top on desktop and mobile; `centered` only centers the bar.
	- Nested submenu options are displayed as collapsible groups with a down or up chevron (the same SVGs as WUISelectpicker), at all levels; previously an option with children replaced the submenu content.
	- Added the `submenuMode` property (`"panel"` by default, `"inner"`, `"quickpanel"` or `"smallpanel"`) and the `--wui-menubar-submenu-opener-openicon-src` and `--wui-menubar-submenu-opener-closeicon-src` variables.
	- The submenu close button shows an x aligned to the right, on desktop and mobile, with the `close` icon (WUIIcon's `x-lg-line`) and the `--wui-menubar-closeicon-src` variable. Removed the `opener-close` and `mobile-opener-close` icons and their `--wui-menubar-opener-closeicon-src` and `--wui-menubar-mobile-opener-closeicon-src` variables.
	- `init()` applies the `centered` and `compacted` classes, and `#addButton()` the `hidden-mobile` class, with `classList.toggle()`.
	- Added the `onOpen` property, a function run when the submenu opens that receives the identifier of the parent button.
	- **Breaking change:** the `expansive`, `autoClose` and `fixed` properties are replaced by `barMode` (`"collapsed"` by default, `"expanded"` or `"autoexpand"`), with no alias. The expander button and the bar header are removed. The submenu close button is always shown and choosing an option without children closes the submenu. A bar flush with the edges is obtained with `--wui-menubar-margin` at `0px` (with a unit), which also removes the bar rounding and its border on the sides touching the screen. The `hiddenPassiveBorder` property is also removed; its effect is now derived from `--wui-menubar-margin: 0px` (the bar border disappears on the sides touching the screen).
	- On mobile, the submenu height fits the content up to the top margin; the list shows scrolling only when it is reached.
	- On mobile, the submenu panel has no bottom rounding: that edge stays behind the bar, and its rounded corners left a gap visible next to the bar ends.
	- The `--wui-menubar-expander-*` variables are replaced by `--wui-menubar-close-bgcolor` and `--wui-menubar-close-iconcolor`.
	- The submenu close button has no effect on hover and its icon uses `--wui-menubar-submenu-button-iconsize`.
	- Added the `submenuReselect` property (`false` by default): with `true`, the submenu of a first-level button with `options` opens only when it is pressed while already selected; the first press only selects it and runs its `onClick`. It does not apply with `submenuMode: "quickpanel"` on desktop.
	- Added the `"quickpanel"` and `"smallpanel"` values of `submenuMode` (`quickpanel-submenu` and `smallpanel-submenu` classes). On desktop they display a compact panel, without header or close button, over the bar and aligned with the button that opens it, with height and width based on its content (capped at the width of the normal panel) and which closes when the pointer (mouse) leaves the menu. `"quickpanel"` opens when the pointer (mouse) hovers over a first-level button with `options` and does not show tooltips in the bar; `"smallpanel"` opens on click and shows the tooltip only while the panel is closed. On mobile they behave like `"panel"`.
	- Added the `separator` button option (`separator` class), which draws a separator line before the button, with the `--wui-menubar-separation-bordercolor` color. It applies in the submenu, in the groups of `submenuMode: "inner"` and in the bar on desktop.
	- **Breaking change:** the `separations` property is renamed to `autoSeparation`, with no alias.
	- The `onClick` and `onSelect` functions (properties and the `onClick` button option) receive `(id, enabled, option)`: `option` is a copy of the button option, without its functions.
	- With `submenuMode: "quickpanel"`, the bar shows the tooltip when the pointer is over a button without `options`.
	- Added the `--wui-menubar-submenu-button-textsize` variable (`14px`, the size of WUISelectpicker options): submenu options no longer use `--wui-menubar-button-textsize`, which now applies only to the bar.
	- Added the `--wui-menubar-mobile-submenu-button-textsize` variable (`16px`, the size of WUISelectpicker options in mobile mode): in mobile mode, the text of submenu options no longer uses `--wui-menubar-submenu-button-textsize`.
	- On desktop, the compact panel of `submenuMode: "quickpanel"` and `"smallpanel"` uses the measures of WUISelectpicker options: `30px` high buttons, `1px` of space between them, `10px` side padding and `10px` between the icon and the text. The normal submenu and mobile mode keep their `36px` buttons.
11. Updated WUIList class version to `0.14`.
	- Fixed bug: the `.overflow` and `.text-overflow` cell selector lacked the comma between its two parts and never matched, so long cell text was not cut with an ellipsis and wrapped to two lines, especially when the row buttons opened.
	- Added the `--wui-list-row-leftpadding`, `--wui-list-row-rightpadding`, `--wui-list-row-borderleftinset` and `--wui-list-row-borderrightinset` variables. The padding applies to the `strip` before the first column and after the last one. The inset places the bottom border of the row at that distance from the list edges. The border moved from each cell to an `::after` of the `strip`, and the rule that left the first cell without border was removed: an empty fixed-width column no longer simulates the inset divider.
	- `print()` now delegates to the private methods `#closeStrips()` (closing of swiped rows, previously duplicated), `#resolveButtonOption()` (per-row or general button options, previously four ternary chains) and `#getClientX()`.
	- Fixed bug: on the second page or later, and in lists with inner rows (`innerContent`), closing a swiped row or pressing one of its buttons looked up the row by position with `.row:nth-of-type()` and targeted another row or none (`TypeError`). Each row now keeps a reference to its element.
	- Fixed bug: `enableRow()` and `openInnerRow()` looked up the row by position with `:nth-of-type()`, which fails under the same conditions; they now look it up by `data-index`.
	- The swipe events of each row were registered once per button; they are now registered once per row.
	- Added the `hidden` row option and the `hiddenRow(index[, hidden])` method, which hides or shows a row and its inner row with the `hidden` class. The borders and radii of the first and last rows, and the separator between rows, moved to the `first` and `last` classes, which the component assigns to the first and last visible rows in `print()`, `hiddenRow()` and `openInnerRow()`, so hidden rows do not receive them.
12. Updated WUITable class version to `0.15`.
	- Split the table text size into one for the column headers and one for the row cells: removed `--wui-table-textsize` and `--wui-table-mobile-textsize`, and added `--wui-table-column-textsize`, `--wui-table-row-textsize`, `--wui-table-mobile-column-textsize` and `--wui-table-mobile-row-textsize`. `font-size` moved from `div.wui-table` to the `th` and `td` rules, in normal and mobile mode. The row defaults keep the previous values (`12px` on desktop and `14px` on mobile) and the column ones are 1px smaller (`11px` and `13px`). A project that redefined the removed variables must use the new ones.
13. Updated WUIForm class version to `0.17`.
	- Added the `getComponent(name[, position])` method, which returns the root element of the WUI component (`wui-selectpicker`, `wui-datepicker`, `wui-timepicker`, `wui-colorpicker`, `wui-avatarpicker`, `wui-switch` or `wui-intensity`) of a field, or `null` if the field has no component.
	- The `fieldStyle` values are now `"box"` (default) and `"line"`, with the `box-fields` and `line-fields` classes: `"fill"`, `"roundfill"`, `"border"` and `"roundborder"`, and the `fill-fields`, `border-fields` and `round-fields` classes were removed. The fill, border and corners of the `"box"` style are defined with the field CSS variables (`--wui-form-input-bordercolor-out`, `--wui-form-input-borderradius`).
	- Renamed the `fieldMode` property to `fieldLayout`. Added a compatibility alias with version `0.16` for the previous name, including the constructor one.
	- Added the `clamp` field class (`clamp-fields` for the whole form) and the `--wui-form-label-inline-lines` variable (`2` by default): in an inline field the label is limited to that number of lines and centered, so a long label no longer makes the field grow. The cut text ends with an ellipsis, and hovering the label shows it whole in its `title`.
	- A `<fieldset>` that contains only a `<legend>` gets `margin-top: 10px` and its `<legend>` gets `top: 0`, so it can be used as a subtitle before a list or another element placed directly in the form `.body`.
	- Renamed the CSS variables `--wui-form-small-textsize` and `--wui-form-mobile-small-textsize` to `--wui-form-smalltextsize` and `--wui-form-mobile-smalltextsize`.
	- Added the body `outertext` class (`.body > .outertext`), a text with a border outside the fieldsets, with the `center` option, and the CSS variables `--wui-form-outertext-borderradius`, `--wui-form-outertext-borderwidth`, `--wui-form-outertext-bordercolor` and `--wui-form-outertext-textcolor`.
	- The `rafThrottle()` function declared inside `init()` became the private method `#rafThrottle()`.
	- Renamed the `icon-left` and `icon-right` field classes to `lefticon` and `righticon`, and the `icon` and `iconRight` item options to `leftIcon` and `rightIcon`. The options keep a compatibility alias with version `0.16`; the classes do not.
	- The `40px` space of a `righticon` field is reserved only while its right icon is visible (without the `hidden` class): a field with validation no longer reserves it while it is valid, and a permanent right icon always keeps it.
	- A field label no longer receives the `fixed` class just because a `<data>` is present: it floats only while the `<data>` is visible (`:has(~ data:not([style*="display: none"]))`). A field with a control and a `<data>` that alternate through `style.display` keeps the label driven by the control while the `<data>` is hidden. `fixed` remains for `date`, `time` and `range` fields.
	- In a `righticon` field with the `invalid` class, the `.opener` (chevron) of `WUISelectpicker`, `WUIDatepicker`, `WUITimepicker` and `WUIColorpicker` is hidden (`visibility: hidden`), so it does not stay under the validation icon; it reappears when `invalid` is removed.
14. Updated WUIFormat class version to `0.9`.
	- Fixed bug: `Number.prototype.wuiToString()`, `Date.prototype.wuiLoad()` and `Date.prototype.wuiToString()` filled the received `options` object with the default values, modifying the caller's object. They now work on a copy merged with the default values.
	- Fixed bug: the `yy` pattern of `Date.prototype.wuiToString()` returned an empty string; it now returns the last two digits of the year.
	- Fixed bug: the `numeric` and `longtime` formats of `Date.prototype.wuiToString()` did not remove the spaces of the pattern (`2026 11 26 09 05 07`); they now return `20261126090507` and `2026-11-26T09:05:07`, the same format that `wuiLoad()` reads.
	- Removed from `Date.prototype.wuiToString()` a branch for `rfc1123` and `rfc2616` that never ran, because those formats return earlier with `toUTCString()`.
15. Updated WUIDatepicker class version to `0.16`.
	- The selection of an option, repeated in `#printMonths()` and `#printDays()`, moved to the private method `#selectOption()`.
	- Fixed bug: when choosing a month, the period header replaced its `.text` and `.icon` elements with `innerHTML`, and from then on it was not updated when navigating and did not show its icon. Now only the text is updated.
	- Fixed bug: when deselecting the selected option, the navigation date was left as `null` and `prev()` or `next()` threw a `TypeError`. The navigation date now keeps the option's date.
16. Updated WUIColorpicker class version to `0.16`.
	- The `rafThrottle()` function declared inside `init()` became the private method `#rafThrottle()`.
17. Updated WUIAvatarpicker class version to `0.4`.
	- Applied the `js-0.2` §9 shorthand properties (`width` and `height`).
18. Updated WUIIntensity class version to `0.9`.
	- The mapping between value and intensity (`none`, `low`, `half` and `high`), written three times with `switch` in the `value` setter and in the `input` event, moved to the private static data `#intensities`.
	- Fixed bug: `init()` did not apply the initial value (`value`) to the `range` nor to `data-value`; the component was left at `3` and without `data-value`, also with `enabled: false`.
19. Updated WUIButton class version to `0.18`.
	- Fixed bug: an icon with `float-left` or `float-right` is absolutely positioned and reserved no space, so it overlapped the button text. A button with a visible icon uses a horizontal padding of `15px` (previously `clamp()` with `2.5vw`) and reserves the icon space on its side (icon offset, icon size and `5px` between the icon and the text), so it grows with its text. An icon with `hidden`, and in mobile mode an icon with `mobile-disabled`, reserve no space.
20. Changed the canonical class order: WUISlider, WUIPaging and WUITabs (previously WUIPaging, WUISlider and WUITabs), in `class-order.md`, the README and `package.json`.
	- Added WUIButtonbar after WUIButton.
21. Modified the WUISelectpicker class `0.16`, without a version change.
	- On desktop, the box options have `1px` of space between them. The maximum height of the list adds that space and still shows 11 options. The mobile mode box does not change.
	- Added the `--wui-selectpicker-viewinput-textalign` and `--wui-selectpicker-box-option-textalign` variables (`left` by default), which set the horizontal alignment of the view input text and of the box option text.

## [v0.17.0] - 2026-11-07

Features:

1. Updated the resource loader `wui.js`.
	- JS code normalized: `warn()` and `error()` applied.
	- Added automatic loading of the complementary style sheets `wui-codebox-0.3.styles.css` and `wui-markdown-0.3.texts.css`, through the `sheets` property of each `libraries` entry.
2. Updated WUICookie class version to `0.6`.
	- JS code normalized: `warn()` and `error()` applied.
	- JS code normalized: blank lines between static fields.
	- `set()` returns `error=` followed by the error detail when the cookie cannot be written (it used to return the literal `"error=detail"`).
3. Updated WUIHead class version to `0.6`.
	- JS code normalized: `typeof` with parentheses.
4. Updated WUIBody class version to `0.11`.
	- JS code normalized: `warn()` and `error()` applied.
	- JS code normalized: blank lines between static fields.
	- Fixed bug: in `import()`, when the module had no JS file, `done` was not executed and the load completion was not checked, so `onCompleted` did not fire if that module finished loading last.
	- JS code normalized: strict comparisons (`value === null` in function setters).
5. Updated WUILanguage class version to `0.10`.
	- JS code normalized: `warn()` and `error()` applied.
	- JS code normalized: blank lines between static fields.
	- JS code normalized: strict comparisons (`value === null` in function setters).
6. Updated WUIScrolly class version to `0.9`.
	- JS code normalized: `warn()` and `error()` applied.
	- JS code normalized: blank lines between static fields.
	- JS code normalized: strict comparisons (`value === null` in function setters).
7. Updated WUIIcon class version to `0.15`.
	- JS code normalized: `warn()` and `error()` applied.
	- Added `building-line` icon.
	- Added `building-fill` icon.
	- Added `gear-wide-alt-fill` icon.
	- Added `gear-wide-fill` icon.
8. Updated WUIFade class version to `0.8`.
	- JS code normalized: blank lines between static fields.
	- The static property `defaults` becomes private (`#defaults`) and is copied with `structuredClone()`. To change `delay` or `display`, use the options of `in()`/`out()` and `wuiFadein()`/`wuiFadeout()`.
9. Updated WUITooltip class version to `0.7`.
	- Added the text size CSS variable `--wui-tooltip-textsize`, which replaces the fixed size.
10. Updated WUIModal class version to `0.14`.
	- Fixed bug: the body scrollbar used the nonexistent variable `--wui-modal-scroll-bgcolor-out` instead of `--wui-modal-body-scroll-bgcolor-out`.
	- Fixed bug: the `@supports (scrollbar-color: auto auto)` condition was invalid and never matched, so `scrollbar-color` was not applied; replaced with `@supports (scrollbar-color: auto)`.
	- Added text size CSS variables, which replace the fixed sizes: `--wui-modal-back-textsize`, `--wui-modal-title-textsize`, `--wui-modal-body-textsize`, `--wui-modal-body-text-textsize`, `--wui-modal-message-text-textsize`, `--wui-modal-message-link-textsize`, `--wui-modal-mobile-back-textsize`, `--wui-modal-mobile-body-textsize`, `--wui-modal-mobile-body-text-textsize` and `--wui-modal-mobile-footer-button-textsize`.
	- Added the `--wui-modal-box-filter` and `--wui-modal-mobile-box-filter` CSS variables, which replace the local `--box-filter` variable.
	- Renamed the CSS variable `--wui-modal-button-warning-textcolor-mobile` to `--wui-modal-mobile-button-danger-textcolor`, and its default value changed from `#f44343` to `#ef4444`.
	- The mobile style of the footer danger button applies to the `danger` class (previously `warning`).
	- Added the `--wui-modal-footer-justify` CSS variable (`center` by default), which sets the horizontal alignment of the footer buttons on desktop.
	- Replaced the if/else blocks with `classList.add()`/`classList.remove()` of the same class with `classList.toggle(class, condition)`, with no behavior change.
	- Added the `--wui-modal-footer-horizontalmargin` CSS variable (`5px` by default), the outer horizontal margin of the first and last visible footer buttons on desktop. Removed the redundant footer `padding-left`/`padding-right` on mobile.
	- Added the `--wui-modal-box-shadow` CSS variable, which replaces the local `--modal-shadow` variable, in the box and in slide pages.
	- Renamed the CSS variables `--wui-modal-button-submit-bgcolor-mobile` and `--wui-modal-button-submit-textcolor-mobile` to `--wui-modal-mobile-button-submit-bgcolor` and `--wui-modal-mobile-button-submit-textcolor`: the `-mobile` marker goes after the component.
11. Updated WUIPaging class version to `0.13`.
	- Fixed bug: the `@supports (scrollbar-color: auto auto)` condition was invalid and never matched, so `scrollbar-color` was not applied; replaced with `@supports (scrollbar-color: auto)`.
	- JS code normalized: strict comparisons (`value === null` in function setters).
12. Updated WUISlider class version to `0.11`.
	- JS code normalized: `typeof` with parentheses.
	- JS code normalized: strict comparisons (`value === null` in function setters).
	- JS code normalized: `#loadHtml()` reads `selector` through its getter.
13. Updated WUITabs class version to `0.8`.
	- Fixed bug: the `@supports (scrollbar-color: auto auto)` condition was invalid and never matched, so `scrollbar-color` was not applied; replaced with `@supports (scrollbar-color: auto)`.
	- Added the text size CSS variable `--wui-tabs-tab-textsize`, which replaces the fixed size.
	- Replaced the if/else blocks with `classList.add()`/`classList.remove()` of the same class with `classList.toggle(class, condition)`, with no behavior change.
	- JS code normalized: `#loadHtml()` reads `selector` through its getter.
14. Updated WUIMenubar class version to `0.11`.
	- Renamed the `topButtons`, `mainButtons` and `bottomButtons` properties to `topOptions`, `mainOptions` and `bottomOptions`.
	- Renamed the `getButtonOptions`, `selectButton` and `enableButton` methods to `getOption`, `selectOption` and `enableOption`.
	- Added version `0.10` compatibility aliases for the previous names, including those in the constructor.
	- Fixed bug: an option without `iconClass` threw an exception when adding an empty class to the icon.
	- Added text size CSS variables, which replace the fixed sizes: `--wui-menubar-button-textsize`, `--wui-menubar-tooltip-textsize` and `--wui-menubar-bubble-textsize`.
	- The default values of `--wui-menubar-bar-button-iconcolor-selected`, `--wui-menubar-bar-button-textcolor-selected`, `--wui-menubar-submenu-button-iconcolor-selected` and `--wui-menubar-submenu-button-textcolor-selected` changed from `#f6f6fa` to `#fff`.
	- The default value of `--wui-menubar-bubble-bgcolor` changed from `#f44343` to `#ef4444`.
	- Added the `--wui-menubar-mobile-bar-borderradius`, `--wui-menubar-mobile-bar-button-borderradius` and `--wui-menubar-mobile-bar-filter` (backdrop filter) CSS variables, which on mobile replace the desktop bar radius and the fixed `50%` radius of the buttons. The mobile bar also uses `--wui-menubar-mobile-bar-bgcolor-top` as background color.
	- On mobile, the closed submenu is hidden (`visibility: hidden`), so it does not show behind the bar when the bar has a larger radius.
	- Replaced the if/else blocks with `classList.add()`/`classList.remove()` of the same class with `classList.toggle(class, condition)`, with no behavior change.
	- Added the `--wui-menubar-shadow` CSS variable, which replaces `--wui-menubar-shadowcolor`, `--wui-menubar-shadowopacity` and the local `--bar-shadow` variable, in the bar and in the open submenu.
	- Added the `--wui-menubar-mobile-bar-height` (`50px`), `--wui-menubar-mobile-bar-button-width` and `--wui-menubar-mobile-bar-button-height` (`36px`) CSS variables, which replace the fixed height and size of the bar and buttons on mobile. Removed `--wui-menubar-mobile-bar-horizpadding` and `--wui-menubar-mobile-bar-vertpadding`: the horizontal margin of the bar is the difference between the bar height and the button height. On mobile, the bar is 50px high (previously 51px), its horizontal margin is 7px per side (previously 10px) and the 5px top margin of the main button row (`.main`) was removed.
	- The default value of `--wui-menubar-mobile-bar-button-borderradius` changed from `50%` to `9999px`, which draws the same circle on square buttons.
	- The bar buttons animate the background color change (`background-color .2s`).
	- JS code normalized: strict comparisons (`value === null` in function setters).
15. Added WUITree class version `0.3`.
	- Graduated from `wuijs-lab-lib`.
	- JS code normalized: strict comparisons (`value === null` in function setters).
16. Updated WUIList class version to `0.13`.
	- Fixed bug: the `--wui-list-row-bordercolor-over` variable was not applied to the row border in hover/focus state.
	- Fixed bug: the `@supports (scrollbar-color: auto auto)` condition was invalid and never matched, so `scrollbar-color` was not applied; replaced with `@supports (scrollbar-color: auto)`.
	- Added text size CSS variables, which replace the fixed sizes: `--wui-list-textsize` and `--wui-list-mobile-textsize`.
	- Added the `--wui-list-shadow` CSS variable, which replaces `--wui-list-shadowcolor` and the local `--row-shadow` variable.
	- Added the `--wui-list-button-bgcolor-danger` CSS variable (`#ef4444`) and the `danger` row button option that applies it; the destructive row action color is now independent of the WUIButton `danger` style.
	- Fixed: with `buttonsStyle: "stretch"`, row buttons without `bgcolor` were transparent; they now use `--wui-list-button-bgcolor-enabled`, as with `"round"`. With `"round"`, disabled buttons use `--wui-list-button-bgcolor-disabled` (previously they showed the enabled color).
	- Replaced the if/else blocks with `classList.add()`/`classList.remove()` of the same class with `classList.toggle(class, condition)`, with no behavior change.
	- Added the `over` row option (`true` by default). When `false`, adds the `non-over` class to the row, which shows neither the hover/focus state nor the pointer cursor.
	- JS code normalized: strict comparisons (`value === null` in function setters).
17. Updated WUITable class version to `0.14`.
	- Fixed bug: the `@supports (scrollbar-color: auto auto)` condition was invalid and never matched, so `scrollbar-color` was not applied; replaced with `@supports (scrollbar-color: auto)`.
	- Added text size CSS variables, which replace the fixed sizes: `--wui-table-textsize` and `--wui-table-mobile-textsize`.
	- The default value of `--wui-table-row-textcolor-selected` changed from `#f6f6f6` to `#fff`.
	- Added the `--wui-table-shadow` CSS variable, which replaces `--wui-table-shadowcolor` and the local `--table-shadow` variable.
	- Replaced the if/else blocks with `classList.add()`/`classList.remove()` of the same class with `classList.toggle(class, condition)`, with no behavior change.
	- JS code normalized: strict comparisons (`value === null` in function setters).
	- Renamed the private method `#darkModeListener()` to `#addColorSchemeObserver()` and its cleanup field to `#colorSchemeCleanup`.
	- Fixed bug: `destroy()` did not disconnect the color scheme observer nor remove the `prefers-color-scheme` listener.
18. Updated WUIForm class version to `0.16`.
	- Fixed bug: the `@supports (scrollbar-color: auto auto)` condition was invalid and never matched, so `scrollbar-color` was not applied; replaced with `@supports (scrollbar-color: auto)`.
	- Added the `fieldMode` property (`"stack"` by default, `"inline"` or `"auto"`), which orders the label and the data input of the fields in a column or in a row; with `"auto"`, in a row and, on mobile, in a column. In `init()` it adds or removes the `inline-fields` class of the main form element, and each field inverts the mode with the `inline` or `stack` class.
	- Added the `mode` key (`"inline"` or `"stack"`) to the `bodyItems` items, which adds that class to the field.
	- Added the `.right` CSS rule for the `.field` elements.
	- Unified the layout of fields in a row: the left icon and the label take a left column of width `--wui-form-label-inline-width` (new CSS variable) and the data entry is aligned to the right. Removed the `--wui-form-label-inline-right` CSS variable.
	- Added the `labelWidth` key (`"auto"` by default) to the `bodyItems` items, which redefines the width of the label column in the field.
	- Added the `align` key (`"left"`, `"center"` or `"right"`) to the `bodyItems` items, which adds the `center` or `right` class to the field to align its content.
	- Added the `hidden`, `resize`, `enabled` and `iconRight` keys to the `bodyItems` items, and the `align` key (`"center"`) to the `bodyItems` sets, which adds the `center` class to the `<fieldset>`.
	- Removed the rules of the optional `mobile` class (`.wui-form.mobile`) and the `--wui-form-mobile-field-bordercolor`, `--wui-form-mobile-label-textcolor` and `--wui-form-mobile-input-bgcolor` CSS variables, used only by those rules.
	- Fixed bug: a label wider than its field overflowed it. In a column, the label is shortened with an ellipsis within the usable width of the field; the label of a data field without border (`noborder` class or `line` style) wraps and the field grows in height. In a row, the label wraps within its column and the row grows in height.
	- Fixed bug: in a column, a field with a label and a compact control (`wui-switch`, `wui-colorpicker`, `wui-intensity`, button, checkbox) drew the control over the label. The label now takes the available width on the left, without floating, and wraps; the control is aligned to the right.
	- Fixed bug: Firefox discarded the whole rule that aligns date and time fields, because it shared a selector with the `::-webkit-date-and-time-value` pseudo-element; it was split into two rules.
	- Reorganized the CSS rules by blocks (base, field styles, column and row modes, icons, components), sorted the declarations according to the specification and removed rules without effect: `.request` and `.response` selectors, `::-ms-*` pseudo-elements, the `:-webkit-autofill` prefix and repeated declarations.
	- Fixed bug: in the `line` style, the bottom line animation when focusing a field never ran, because the `:focus-within::after` rule was placed before the `::after` rule with the same specificity.
	- Fixed bug: on mobile, the minimum height of the fields excluded the nonexistent `textarea` class; it now excludes `autosize`, as on desktop.
	- Fixed bug: in a row, with the `fill` and `roundfill` styles, a `wui-button` kept the WUIButton minimum width (180px) and covered its label. It is now aligned to the right with `--wui-form-button-minwidth` and the field height, as with `border` and `line`.
	- Fixed bug: in a column, the floating label of the first field of a form without `legend` was cut off by the top edge of the scrolling container. The first column field of each `fieldset` adds a 20px top margin for the floating label, even when texts or messages precede it.
	- Added text size CSS variables, which replace the fixed sizes: `--wui-form-textsize`, `--wui-form-button-textsize`, `--wui-form-small-textsize`, `--wui-form-mobile-textsize`, `--wui-form-mobile-button-textsize` and `--wui-form-mobile-small-textsize`.
	- Added the `--wui-form-button-smallwidth` CSS variable: minimum width of the field `wui-button` elements that contain only an icon.
	- Added the `--wui-form-message-textsize` and `--wui-form-mobile-message-textsize` CSS variables: text size of the messages (`.message`), separate from the form text. Message text changes from 14px to 15px, and in mobile mode from 15px to 17px.
	- The default value of `--wui-form-input-bordercolor-invalid` changed from `#f44343` to `#ef4444`.
	- The default value of `--wui-form-mobile-textsize` changed from `15px` to `16px`: Safari on iOS zooms the page when focusing fields with text smaller than 16px.
	- Removed the `headerButtonStyle`, `bodyButtonStyle` and `footerButtonStyle` properties, the `join-buttons` CSS class and its rules (including the `ungrouped` class): button joining moved to the `join` property of WUIButton, set by whoever creates the buttons.
	- Added the `--wui-form-button-bordercolor-out`, `--wui-form-button-bordercolor-disabled`, `--wui-form-button-bordercolor-submit-out`, `--wui-form-button-bordercolor-danger-out`, `--wui-form-button-bordercolor-danger-over`, `--wui-form-button-bgcolor-out` and `--wui-form-button-bgcolor-over` CSS variables: colors of all header and body buttons, joined or not. In those areas the form redefines the WUIButton color variables (`--wui-button-{default,submit,danger}-*` and `--wui-button-join-*`) with them; footer buttons keep the WUIButton colors. The default values reproduce the WUIButton look.
	- Fixed bug: text, `select` and `textarea` fields had a fixed 30px height and measured 32px with the field border, while color, range, checkbox and `data` fields, single-line WUI pickers and buttons inside fields measured `--wui-form-input-height` (30px). Now that height is computed as `--wui-form-input-height` (on mobile, `--wui-form-mobile-input-height`) minus the border (`--wui-form-input-borderwidth`), and every field measures the variable. The `--wui-form-input-height` default value changed from `30px` to `32px`, to keep the text field height.
	- Fixed: the border of invalid `wui-switch` and `wui-colorpicker` in row fields used the nonexistent `--wui-switch-bordercolor-invalid` and `--wui-colorpicker-bordercolor-invalid` variables (it showed the text color); it now uses `--wui-form-input-bordercolor-invalid`, like the other fields.
	- Fixed: the `wui-selectpicker`, `wui-datepicker` and `wui-timepicker` overrides inside fields used old names (`--wui-*-bordercolor` and `--wui-*-viewinput-paddingleft`) and had no effect. They now use `--wui-*-bordercolor-(out|over|disabled)` and `--wui-*-viewinput-leftpadding`: the text of the three pickers sits 10px from the field border and, with `icon-left`, aligned with the other fields (previously date and time sat 10px further right).
	- Field sets (`fieldset`) are shown as blocks with the `--wui-form-fieldset-bgcolor` background, the `--wui-form-fieldset-borderradius` radius (new CSS variable, `10px`) and 15px 20px padding. The `legend` sits above the block, outside its background. Sets are 10px apart, or 40px when the next one has a `legend`. `--wui-form-fieldset-bgcolor`, previously used only by the `mobile` class, changed its default value from `#fff` to `transparent`.
	- Added the `fieldsetBackground` property (`true` by default). When `false`, `init()` adds the `transparent-fieldsets` class to the main element, which shows the sets without background. Added the `background` key to the `bodyItems` sets: `false` adds the `transparent` class to the `<fieldset>`.
	- Added the `--wui-form-message-shadow` CSS variable, which replaces `--wui-form-message-shadowcolor` and the local `--message-shadow` variable; the default shadow opacity changed from 40% to 20%. Messages are 20px apart (previously 10px) and the last visible message of a set has no bottom margin.
	- The default value of `--wui-form-legend-texttransform` changed from `uppercase` to `capitalize`, and that of `--wui-form-mobile-input-height` from `34px` to `32px`.
	- Legends, field sets, data inputs and texts inherit the font weight (`font-weight: inherit`).
	- Replaced the if/else blocks with `classList.add()`/`classList.remove()` of the same class with `classList.toggle(class, condition)`, with no behavior change.
	- Fixed: inside a field with `icon-left`, the `wui-selectpicker` option icon (`viewicon`) overlapped the field icon; it now sits after the field icon, followed by the text.
	- Renamed the private method `#darkModeListener()` to `#addColorSchemeObserver()` and its cleanup field to `#colorSchemeCleanup`.
19. Updated WUIFormat class version to `0.8`.
	- Renamed the `String.wuiValidateNid()` prototype method to `String.wuiValidateTin()` (TIN: tax identification number).
	- Renamed the `validateNid()` method to `validateTin()`.
	- Added version `0.7` compatibility aliases for the previous names.
	- JS code normalized: strict comparisons (`typeof (codeTen) === "string"` and `tld !== undefined` instead of `!= null`).
20. Updated WUISelectpicker class version to `0.16`.
	- Fixed bug: the `@supports (scrollbar-color: auto auto)` condition was invalid and never matched, so `scrollbar-color` was not applied; replaced with `@supports (scrollbar-color: auto)`.
	- Fixed bug: the visible input did not reflect text changes in the `<select>` options (for example, WUILanguage translations), staying empty or in the previous language and making `isValid()` fail. A `MutationObserver` on the `<select>` updates the input and is disconnected in `destroy()`.
	- Fixed bug: disabled options could be selected by click, with the arrow keys and Enter, and received focus on hover. Now they do not respond to click or hover, and arrow-key navigation skips them.
	- Fixed bug: `hiddenOption()` was reverted when the selector closed, because `close()` read the hidden state from `options` instead of the `<select>`.
	- Fixed bug: an option declared with `hidden: true` was shown again when the selectpicker closed, because the `<select>` `<option>` was created without the `hidden` property that `close()` reads.
	- Added the `maxOptions` property (`11` by default), which defines the maximum number of options visible in the selector list.
	- Added the `"auto"` value to the `openDirection` property, which is now the default value: when opening, it unfolds downwards if it fits completely and, otherwise, towards the side with more space, considering scrolling containers.
	- Added text size CSS variables, which replace the fixed sizes: `--wui-selectpicker-viewinput-textsize`, `--wui-selectpicker-box-button-textsize`, `--wui-selectpicker-mobile-viewinput-textsize` and `--wui-selectpicker-mobile-box-button-textsize`.
	- Added the `--wui-selectpicker-box-filter` CSS variable, which replaces the local `--box-filter` variable.
	- In `hidden` mode, the box buttons use `--wui-selectpicker-mobile-box-button-textsize` (17px), the same as in mobile mode and in the other pickers; they used 15px before.
	- The default value of `--wui-selectpicker-mobile-viewinput-textsize` changed from `15px` to `16px`, to avoid Safari on iOS zooming when the input is focused.
	- Replaced the if/else blocks with `classList.add()`/`classList.remove()` of the same class with `classList.toggle(class, condition)`, with no behavior change.
	- Renamed the `--wui-selectpicker-box-button-horizpadding` and `--wui-selectpicker-box-button-vertpadding` CSS variables to `--wui-selectpicker-box-button-horizontalpadding` and `--wui-selectpicker-box-button-verticalpadding`.
	- Added the `--wui-selectpicker-box-option-textsize` (`14px`) and `--wui-selectpicker-mobile-box-option-textsize` (`16px`) CSS variables, text size of the box options.
	- The view input inherits the font weight (`font-weight: inherit`).
	- Renamed the private method `#darkModeListener()` to `#addColorSchemeObserver()` and its cleanup field to `#colorSchemeCleanup`.
21. Updated WUIDatepicker class version to `0.15`.
	- Applied the code specifications: `typeof` with parentheses, reading `selector` through its getter and destructuring `#htmlElements` in the `value`, `min` and `max` getters.
	- Added the `"auto"` value to the `openDirection` property, which is now the default value: when opening, it unfolds downwards if it fits completely and, otherwise, towards the side with more space, considering scrolling containers.
	- Added text size CSS variables, which replace the fixed sizes: `--wui-datepicker-viewinput-textsize`, `--wui-datepicker-box-textsize`, `--wui-datepicker-box-month-textsize`, `--wui-datepicker-box-week-textsize`, `--wui-datepicker-box-day-textsize`, `--wui-datepicker-mobile-viewinput-textsize`, `--wui-datepicker-mobile-box-textsize`, `--wui-datepicker-mobile-box-month-textsize`, `--wui-datepicker-mobile-box-week-textsize` and `--wui-datepicker-mobile-box-day-textsize`.
	- Added the `--wui-datepicker-box-filter` CSS variable, which replaces the local `--box-filter` variable.
	- The default value of `--wui-datepicker-mobile-viewinput-textsize` changed from `15px` to `16px`, to avoid Safari on iOS zooming when the input is focused.
	- Replaced the if/else blocks with `classList.add()`/`classList.remove()` of the same class with `classList.toggle(class, condition)`, with no behavior change.
	- The view input inherits the font weight (`font-weight: inherit`).
	- Renamed the private method `#darkModeListener()` to `#addColorSchemeObserver()` and its cleanup field to `#colorSchemeCleanup`.
22. Updated WUITimepicker class version to `0.14`.
	- Fixed bug: the `@supports (scrollbar-color: auto auto)` condition was invalid and never matched, so `scrollbar-color` was not applied; replaced with `@supports (scrollbar-color: auto)`.
	- Added the `"auto"` value to the `openDirection` property, which is now the default value: when opening, it unfolds downwards if it fits completely and, otherwise, towards the side with more space, considering scrolling containers.
	- Added text size CSS variables, which replace the fixed sizes: `--wui-timepicker-viewinput-textsize`, `--wui-timepicker-box-option-textsize`, `--wui-timepicker-box-button-textsize`, `--wui-timepicker-mobile-viewinput-textsize`, `--wui-timepicker-mobile-box-option-textsize` and `--wui-timepicker-mobile-box-button-textsize`.
	- Added the `--wui-timepicker-box-filter` CSS variable, which replaces the local `--box-filter` variable.
	- The default value of `--wui-timepicker-mobile-viewinput-textsize` changed from `15px` to `16px`, to avoid Safari on iOS zooming when the input is focused.
	- Replaced the if/else blocks with `classList.add()`/`classList.remove()` of the same class with `classList.toggle(class, condition)`, with no behavior change.
	- The view input inherits the font weight (`font-weight: inherit`).
	- JS code normalized: strict comparisons (`value === null` in function setters).
	- JS code normalized: conditional classes are set with `classList.toggle()`.
	- JS code normalized: `#loadHtml()` reads `selector` through its getter.
	- Renamed the private method `#darkModeListener()` to `#addColorSchemeObserver()` and its cleanup field to `#colorSchemeCleanup`.
23. Updated WUIColorpicker class version to `0.15`.
	- Fixed bug: the `@supports (scrollbar-color: auto auto)` condition was invalid and never matched, so `scrollbar-color` was not applied; replaced with `@supports (scrollbar-color: auto)`.
	- Added the `"auto"` value to the `openDirection` property, which is now the default value: when opening, it unfolds downwards if it fits completely and, otherwise, towards the side with more space, considering scrolling containers.
	- Added text size CSS variables, which replace the fixed sizes: `--wui-colorpicker-box-textsize` and `--wui-colorpicker-mobile-box-textsize`.
	- Added the `--wui-colorpicker-box-filter` CSS variable, which replaces the local `--box-filter` variable.
	- Replaced the if/else blocks with `classList.add()`/`classList.remove()` of the same class with `classList.toggle(class, condition)`, including the `empty` state blocks (button, preview and text) and the tab switch (`selected`/`hidden`), with no behavior change.
	- JS code normalized: strict comparisons (`value === null` in function setters).
	- JS code normalized: conditional classes are set with `classList.toggle()`.
	- Renamed the private method `#darkModeListener()` to `#addColorSchemeObserver()` and its cleanup field to `#colorSchemeCleanup`.
24. Updated WUIAvatarpicker class version to `0.3`.
	- JS code normalized: conditional classes are set with `classList.toggle()`.
25. Updated WUISwitch class version to `0.11`.
	- JS code normalized: strict comparisons (`value === null` in function setters).
	- JS code normalized: conditional classes are set with `classList.toggle()`.
	- JS code normalized: `#loadHtml()` reads `selector` through its getter.
26. Updated WUIIntensity class version to `0.8`.
	- JS code normalized: `typeof` with parentheses.
	- JS code normalized: strict comparisons (`value === null` in function setters).
	- JS code normalized: conditional classes are set with `classList.toggle()`.
	- JS code normalized: `#loadHtml()` reads `selector` through its getter.
27. Updated WUIButton class version to `0.17`.
	- Fixed bug: the horizontal padding was fixed (`5px`), because the central `clamp()` value was in pixels and fell below the minimum. It now scales with the screen width (`2.5vw`) between a minimum of `7px` and `--wui-button-default-horizontalpadding`.
	- Added text size CSS variables, which replace the fixed sizes: `--wui-button-mobile-default-textsize` and `--wui-button-mobile-submit-textsize`.
	- Added the `--wui-button-default-shadow` CSS variable, which replaces the local `--button-shadow` variable.
	- Renamed the `warning` property to `danger`, and the `warning` CSS class to `danger`. Added a version `0.16` compatibility alias for the `warning` property (also in the constructor); the `warning` CSS class is no longer applied.
	- Renamed the `--wui-button-warning-*` CSS variables to `--wui-button-danger-*`, and their default value changed from `#f44343` to `#ef4444`.
	- Added the `--wui-button-default-borderradius` CSS variable (`9999px`), which replaces the local `--button-radius` variable and draws the same capsule.
	- Added the `outlined` property (`false` by default) and the `outlined` CSS class: outline button with a transparent background, and border, text and icon in the variant accent color (`default`, `submit` or `danger`); when selected it is filled, and when disabled it keeps the disabled colors.
	- Added the `join` property (`false` by default) and the `join` CSS class, which replace the `join-buttons` class of WUIForm: it joins the button to the contiguous visible `join` buttons in the same container. The gap between them, and the radius and border of the shared sides, are removed, and a separator (`::after` of each `join` button, transparent on the last of the group or when it stands alone) divides each pair; on mobile the group does not wrap and the buttons shrink to fit. `submit` and `danger` buttons with the `outlined` style take the group background at rest. It can be changed after `init()`.
	- Added the `--wui-button-join-bordercolor-out`, `--wui-button-join-bordercolor-disabled`, `--wui-button-join-bordercolor-submit-out`, `--wui-button-join-bordercolor-danger-out`, `--wui-button-join-bordercolor-danger-over`, `--wui-button-join-bgcolor-out`, `--wui-button-join-bgcolor-over`, `--wui-button-join-bgcolor-selected`, `--wui-button-join-bgcolor-disabled`, `--wui-button-join-separatorcolor-out`, `--wui-button-join-separatorcolor-over`, `--wui-button-join-separatorcolor-selected`, `--wui-button-join-separatorcolor-disabled` and `--wui-button-join-separator-verticalmargin` (`5px`) CSS variables, for joined buttons.
	- Renamed the `--wui-button-default-horizpadding`, `--wui-button-default-vertpadding`, `--wui-button-icon-float-padding` and `--wui-button-mobile-icon-float-padding` CSS variables to `--wui-button-default-horizontalpadding`, `--wui-button-default-verticalpadding`, `--wui-button-icon-float-horizontalpadding` and `--wui-button-mobile-icon-float-horizontalpadding`. AgroMapp redefines the old names in `settings/wui.css` and `styles/buttons.css` (and `--wui-menubar-mobile-bar-horizpadding`/`vertpadding`): it must update them when migrating to this version.
	- JS code normalized: strict comparisons (`value === null` in function setters).
28. Added WUICodebox class version `0.3`.
	- Graduated from `wuijs-lab-lib`.
	- Fixed bug: creating the instance without parameters (`new WUICodebox()`) threw an exception.
	- Renamed the CSS variables `--wui-codebox-token-*` to `--wui-codebox-code-*`.
29. Added WUIMarkdown class version `0.3`.
	- Graduated from `wuijs-lab-lib`.
	- The CSS variable `--wui-markdown-iframe-textcolor` is applied as the text color of the `body` of every same-origin `<iframe>` inside `.wui-markdown`, when it loads and when the light/dark color scheme changes. Cross-origin `<iframe>` elements are skipped.

## [v0.16.1] - 2026-10-16

Features:

1. Updated the resource loader `wui.js`.
	- Standardized the cache buster use.
2. Added WUIHttp class version `0.2`.
	- Graduated from `wuijs-lab-lib`.
	- The `token` property accepts `null` to remove the token.
	- `getUrlContent()` and `response()` accept the `signal` option (`AbortSignal`) to cancel the request. `getUrlContent()` rejects with `"abort"`; `response()` rejects with `fetch`'s `AbortError`.
	- Fixed bug: the `null` default value of the `token` property was not assigned.
	- Fixed bug: the content type of the `base64` response was not deduced when the URL included parameters or a fragment.
	- Fixed bug: `getUrlContent()` sent the body in `GET` and `HEAD` requests.
	- Fixed bug: `responseJson()` modified the `responseType` option of the received `options` object.
3. Updated WUILanguage class version to `0.9`.
	- Standardized the cache buster use.
4. Updated WUIList class version to `0.12`.
	- Added the `buttons` row option, an array with the `iconClass`, `bgcolor` and `enabled` options per button, in the same order as the `buttons` property. These options take precedence over the same row button options.
5. Updated WUITable class version to `0.13`.
	- Added the `selectable` row option. The `selectable` property takes precedence over this option.
	- `selectRow()`, `selectPageRows()` and `selectAllRows()` do not select non-selectable rows, and `getSelectedIds()` does not include them. Unselecting has no restrictions.
6. Updated WUIForm class version to `0.15`.
	- Renamed the `fill`, `line`, `border` and `round` style classes of the main form element to `fill-fields`, `line-fields`, `border-fields` and `round-fields`. Removed the `curve` class, equivalent to `round`.
	- Added the `fieldStyle` property (`"fill"` by default, `"roundfill"`, `"border"`, `"roundborder"` or `"line"`), which in `init()` adds the corresponding field style classes to the main form element.
	- Added the `headerButtonStyle`, `bodyButtonStyle` and `footerButtonStyle` properties (`"none"` by default or `"join"`). With `"join"`, `init()` adds the `join-buttons` class to the form header, body or footer, which joins the contiguous buttons of the area, removing the gap between them and the radius of the corners in contact.
	- Fixed bug: `getText()` and `setText()` always returned `null` (regression since version `0.10`).
	- Fixed bug: `getFormData()` threw an exception when the component did not contain a `<form>` element.
	- Fixed bug: `reset()` could match the wrong field or label due to operator precedence.
	- `setType()`, `setValue()` and `setEnabled()` changed from arrow function properties to class methods.
	- HTML elements are loaded once in the constructor; the `selector` setter and `init()` no longer repeat it.
	- Removed the `-webkit-` prefixes from the `mask-image`, `mask-position` and `mask-repeat` properties.
7. Added WUIAvatarpicker class version `0.2`.
	- Graduated from `wuijs-lab-lib`.
	- Implemented the `size` property, which defines the size of the preview area, the circular mask and the menu.
	- Added the `--wui-avatarpicker-preview-size` CSS variable.
	- Added the `destroy()` method.
	- Fixed bug: the menu was duplicated when it already existed in the HTML markup.
	- Fixed bug: the `minImageSize` property was not applied when validating the image size.
	- Fixed bug: the scale control was never enabled or disabled.
	- Fixed bug: an empty image showed the broken image icon.
	- Fixed bug: the scale control did not return to its middle value when cleared.
	- Fixed bug: scaling compared the image width with the preview area height.
	- Fixed bug: files exceeding `maxFileSize` were still read.
	- Fixed bug: the image could be dragged while the component was disabled.
	- Fixed bug: the `name` property was not applied after `init()`.
	- Fixed bug: the framing parameters (`params`) of a previous image were applied when importing a new file.

## [v0.16.0] - 2026-10-04

Features:

1. Updated the resource loader `wui.js`.
2. Updated WUIIcon class version to `0.14`.
	- Added `opacity-0` CSS class which assigns an opacity of 0%.
	- Added `opacity-25` CSS class which assigns an opacity of 25%.
	- Added `opacity-50` CSS class which assigns an opacity of 50%.
	- Added `opacity-75` CSS class which assigns an opacity of 75%.
	- Added `page-line` icon.
	- Added `page-fill` icon.
	- Added `pages-line` icon.
	- Added `pages-fill` icon.
	- Added `page-check-line` icon.
	- Added `page-check-fill` icon.
	- Added `pages-check-line` icon.
	- Added `pages-check-fill` icon.
3. Updated WUIFade class version to `0.7`.
	- The fade in and fade out transitions were reimplemented with CSS `transition` on `opacity`, replacing `requestAnimationFrame()`. The `transition` property is applied inline during the effect and its previous value is restored afterwards.
	- An effect executed while another one is in progress on the same element interrupts the previous one and continues from the current opacity. The `callback` of the interrupted effect is not executed.
	- Fixed error: a `wuiFadeout()` executed during a `wuiFadein()` left the element visible, because both animation loops competed for the opacity.
4. Updated WUIModal class version to `0.13`.
	- Added the `mode` property of list type with the values ​​`message`, `page`, `smallpage`, and `slidepage` (default: `page`) to specify the display mode—a task previously handled directly via CSS classes.
	- Added the boolean `overlay` property (default: `true`) to disable the background overlay.
	- Added the boolean `priority` property (default: `false`) to give the modal stacking priority (`z-index`).
	- Added the `slidePosition` property of list type with the values `left` and `right` (default: `right`) to define the opening and closing side when the `mode` property is `slidepage`.
	- Renamed the `openDelay` property to `transitionDelay`, and its default value changed from `200` to `300`.
	- Added the `--wui-modal-transition-delay` CSS variable.
	- Added the `--wui-modal-slidepage-box-width` CSS variable.
	- Added the `--wui-modal-box-borderwidth` CSS variable.
	- Added the `--wui-modal-box-bordercolor` CSS variable.
	- The opening, maximizing and closing animations were reimplemented with CSS `transition` on `transform` and `opacity`, replacing `requestAnimationFrame()` and avoiding layout recalculation on every frame. The `prefers-reduced-motion` preference is respected.
	- When the `mode` property is `slidepage` and `overlay` is `false`, the container element fits the modal box and takes over the margin, shadow and movement, allowing interaction with the background page.
	- Fixed error: in `slidepage` mode the container element was trimmed by the top and bottom margin, leaving strips without overlay.
	- Fixed error: in `smallpage` mode on mobile, dragging the header `topbar` upward ran `maximize()` (and `onMaximize`) but the box was not maximized, since the maximized rule excluded the `small` class. The box is now positioned with a numeric `top` so it animates like `page` mode.
	- Fixed error: on mobile, the box `backdrop-filter` made it the containing block of its `position: fixed` descendants, so the overlay and box of a `WUISelectpicker`, `WUIDatepicker`, `WUITimepicker` or `WUIColorpicker` inside a modal opened trapped within the modal box instead of full screen. The background blur of the box is disabled on mobile.
	- Removed 4 CSS declarations with no effect (they repeated values already applied by a less specific rule), relocated 2 rules according to the structure in `docs/specs/code-css.md` and fixed the indentation of 1 declaration.
5. Updated WUIPaging class version to `0.12`.
	- Page movement was reimplemented with CSS `transition` on `transform`, replacing `left` and avoiding layout recalculation on every frame. The selected page is left with `transform: none` so that `position: fixed` elements inside it are not affected. The `prefers-reduced-motion` preference is respected.
	- The end of the page change is detected with the `transitionend` event, replacing a `setTimeout()` computed from the `--wui-paging-page-transition-time` CSS variable.
	- Added the `static` CSS class for page changes without animation (`select()` with `instant` set to `true`).
	- Fixed error: when `select()` was executed during an ongoing transition, the delayed completion of the previous transition assigned the `left`/`right` class to the newly selected page, leaving it out of view. The ongoing transition is now completed before starting the new one.
	- Fixed error: `back()` always went back to the first page when the history index was greater than `0`, because `getTarget()` returned an empty identifier for those indexes.
	- `onSelect` and `onChange` always receive the identifier (`data-target`) of the selected page, even when `select()` is called with a numeric index. This fixes the error in `back()`, which passed the index instead of the identifier.
	- `back()` executes `onBack` when the transition ends instead of using an independent `setTimeout()`.
	- The HTML element is located when the object is constructed (`#loadHtml()`), following the class structure specification. Assigning `selector` after construction no longer relocates the element.
	- Fixed the order of 2 CSS declarations.
6. Updated WUISlider class version to `0.10`.
	- Added the numeric `transitionDelay` property (default: `200`), replacing the fixed animation duration.
	- Added the `--wui-slider-transition-delay` CSS variable.
	- The slide animation was reimplemented with CSS `transition` on `transform`, replacing `requestAnimationFrame()` on `left` and avoiding layout recalculation on every frame. The `prefers-reduced-motion` preference is respected.
	- `prev()` and `next()` are ignored while a transition is in progress; `go()` cancels the ongoing transition before positioning.
	- The creation of the pagination indicators was moved from `init()` to the constructor.
	- Removed redundant CSS rules from the `image` class.
	- Fixed error: the drag direction was not reset on release, so a later click without dragging could move the slider.
	- The active slide is left with `transform: none` so that `position: fixed` elements inside it are not affected.
7. Updated WUIList class version to `0.11`.
	- The `under` class of the button group is assigned when the row slide transition ends (`transitionend` event) instead of a fixed 400 ms `setTimeout()`.
	- The suppression of the click after a drag was decoupled from the timer: the drag direction is reset when a new drag starts or when the click is processed.
	- The `prefers-reduced-motion` preference is respected.
	- Removed 1 CSS rule and 1 declaration with no effect (the `.strip` element has no border), 1 rule that repeated the values of another one, and 2 selectors for elements the component does not generate (`.footer` and `.message`).
	- Fixed the CSS declaration order in 5 rules and relocated 1 rule according to the structure in `docs/specs/code-css.md`.
8. Updated WUITable class version to `0.12`.
	- Added the `selectPageRows(page, selected)` method, to select or unselect all rows of a page.
	- Added the `selectAllRows(selected)` method, to select or unselect all rows of the data.
	- Fixed error: `selectRow()` and `enableRow()` located the row by its position in `<tbody>` (`nth-of-type`) using the global index, so with paging enabled, on any page other than the first one they did not update the row or updated a different one. The row is now located by its `data-index` attribute.
9. Updated WUIForm class version to `0.14`.
	- Added style support for the indeterminate `<progress>` bar (without the `value` attribute), which kept the browser's native style: the base styles now apply to every `progress` element, and the indeterminate bar shows an animated gradient built from the `--wui-form-progress-bgcolor` and `--wui-form-progress-valuecolor` CSS variables. The `prefers-reduced-motion` preference is respected.
10. Updated WUIFormat class version to `0.7`.
	- Renamed the `locales` property to `locale`.
11. Updated WUISelectpicker class version to `0.15`.
	- Added the `--wui-selectpicker-box-option-iconopacity-out` CSS variable.
	- Added the `--wui-selectpicker-box-option-iconopacity-over` CSS variable.
	- Added the `--wui-selectpicker-box-option-iconopacity-selected` CSS variable.
	- Added the `--wui-selectpicker-box-option-iconopacity-disabled` CSS variable.
	- Added the `onStartOpen` function property (default: `null`), run when the selector starts opening. If it returns exactly `false`, the opening is cancelled.
	- Added the boolean `hidden` property (default: `false`) to the **Menu Options** definition, to hide an option from the list. The option stays hidden after the selector is closed.
	- Added the `hiddenOption(index, hidden)` method, to hide or show an option of the list by its position.
	- Added the boolean `enabled` property (default: `true`) to the **Menu Options** definition, to disable an option of the list.
	- Added the `enabledOption(index, enabled)` method, to enable or disable an option of the list by its position.
	- Fixed error: the footer's `cancel`/`accept` buttons were created without `type="button"`, so by HTML default they
	  acted as `type="submit"`. Inside an ancestor `<form>` (e.g. a filter modal's form), clicking either one triggered
	  that form's native submit instead of just closing/accepting the picker.
	- Fixed the CSS declaration order in the forced mobile-width hiding block, which did not follow the rules in
	  `docs/specs/code-css.md`.
	- Removed 2 CSS rules with no effect (they duplicated a `display: block` already applied by a less specific rule).
	- In mobile mode, the hidden overlay keeps `display: block` with `0` opacity, as in `WUIDatepicker`, `WUITimepicker` and `WUIColorpicker`, so it opens and closes with an opacity transition.
	- Removed 2 CSS rules, 1 selector and 4 declarations with no effect, and in `hidden` mode and mobile the base `.box` rule was placed before its `.hidden` variant.
12. Updated WUIDatepicker class version to `0.14`.
	- Renamed the `locales` property to `locale`.
	- Fixed error: same error and same fix as WUISelectpicker (footer's `cancel`/`accept`).
	- Removed the `extended` class, meant to increase the box height for months spanning 6 weeks. It was never
	  implemented in CSS (the height stayed fixed) and had no visual effect; the logic that generates the sixth week
	  of days is unchanged.
	- Fixed the order of 2 CSS declarations and removed 3 rules with no effect (they repeated values already applied
	  by a less specific rule).
	- Fixed error: the mobile font-size adjustment of the inputs used the `> input[type="text"]` selector, which matched no element (the inputs are inside `.inputs`).
	- Removed 3 CSS rules and 1 selector with no effect, removed the `-webkit-mask-*` prefixes (the standard properties were already declared), and in `hidden` mode and mobile the base `.box` rule was placed before its `.hidden` variant.
13. Updated WUITimepicker class version to `0.13`.
	- Fixed error: same error and same fix as WUISelectpicker (footer's `cancel`/`accept`).
	- Fixed error: the `> input[type="text"]` selector of the mobile-mode size adjustment matched no element (the
	  actual input is nested inside `.inputs`), so the font-size adjustment was never applied.
	- Removed 3 CSS rules with no effect (they repeated values already applied by a less specific rule).
	- Removed 1 CSS rule, 1 selector and 2 declarations with no effect, the `-webkit-mask-*` prefixes (the standard properties were already declared) and `-webkit-overflow-scrolling` (no effect since iOS 13), and in `hidden` mode and mobile the base `.box` rule was placed before its `.hidden` variant.
14. Updated WUIColorpicker class version to `0.14`.
	- Fixed error: same error and same fix as WUISelectpicker (footer's `cancel`/`accept`), plus the `.button` element (the trigger
	  that opens the picker) had the same issue.
	- Fixed error: the `disabled` state rule targeted the container element instead of the button, so it had no
	  visual effect.
	- Fixed the order of 2 CSS declarations, removed 1 rule with no effect, and regrouped the `.list.hidden` rule next
	  to its sibling rules.
	- Removed 4 CSS rules, 1 selector and 1 declaration with no effect, and in `hidden` mode and mobile the base `.box` rule was placed before its `.hidden` variant.
15. Updated WUIButton class version to `0.16`.
	- The horizontal padding is computed with `clamp(min(5px, var(--wui-button-default-horizpadding)), 5%, var(--wui-button-default-horizpadding))`: it shrinks in narrow containers (the percentage is relative to the containing element's width) down to a minimum of `5px`, and the `--wui-button-default-horizpadding` CSS variable now defines the maximum. If the variable is less than `5px`, its value is kept.
	- Removed 1 redundant CSS declaration (`border-radius` in `.submit`) and fixed the order of 1 declaration.

## [v0.15.0] - 2026-09-27

Features:

1. Updated the resource loader `wui.js`.
2. Updated WUIBody class version to `0.10`.
	- Renamed the `importSections()` method to `compose()`, along with its `sections` argument and the `sections` key of its descriptors, now `fragments`. The "section" concept is now called "fragment" to avoid the clash with the `<section>` HTML tag, which is only one of the possible container tags. The `compose` verb sets this declarative operation apart from the `import()` method, which operates on a single already existing element.
	- Added `header` and `footer` suffix as a valid automatic mode suffixes (`auto=true`) for fragment ids in the `compose()` method.
	- Fixed error: in `compose()` method.
3. Updated WUILanguage class version to `0.8`.
	- Fixed error: `load()` setting `responseType` to `"json"` in `json` mode while `onload` reads `responseText`, a combination the XHR spec forbids: every language load threw `InvalidStateError` and the page stalled. The mime type override alone is enough.
	- Fixed error: `load()` merging language sets with a shallow `Object.assign` two levels deep, which let a set that only patches a few leaf keys (e.g. a `-custom` overlay file) wipe out sibling keys nested under the same object. Merging is now recursive.
	- Added the `fixedDictionary` property that defines a dictionary of terms whose keys are replaced by their value in the texts of every loaded language.
	- Added the `langDictionary` property that defines a dictionary of terms per language whose keys are replaced by their value only in the texts of the matching language.
	- Added the private `#translate()` method that applies the replacement of the terms of both dictionaries while the language files are being loaded. This makes it possible to use the `json` mode instead of the `js` mode when value insertions are required in the texts.
4. Updated WUIScrolly class version to `0.8`.
	- Renamed the internal `debounce()` function to `rafThrottle()`, a name that reflects its actual behavior (it throttles execution via `requestAnimationFrame`, it does not wait for inactivity like a classic debounce).
5. Updated WUIIcon class version to `0.13`.
	- Added `database-line` icon.
	- Added `database-fill` icon.
	- Added `database-add-line` icon.
	- Added `database-add-fill` icon.
	- Added `database-dash-line` icon.
	- Added `database-dash-fill` icon.
	- Added `database-check-line` icon.
	- Added `database-check-fill` icon.
	- Added `database-down-line` icon.
	- Added `database-down-fill` icon.
	- Added `database-up-line` icon.
	- Added `database-up-fill` icon.
6. Updated WUIFade class version to `0.6`.
	- Replaced the `wuiFadein()`/`wuiFadeout()` animation loop, based on `setInterval` with fixed steps, with one based on `requestAnimationFrame` interpolating by elapsed time.
7. Updated WUIModal class version to `0.12`.
	- Replaced the three animation loops (open, close and maximize), based on `setInterval` with fixed steps, with loops based on `requestAnimationFrame` by elapsed time, keeping the existing easing curve.
	- Renamed the internal `debounce()` function to `rafThrottle()`, a name that reflects its actual behavior (it throttles execution via `requestAnimationFrame`, it does not wait for inactivity like a classic debounce).
8. Updated WUIPaging class version to `0.11`.
	- Renamed the internal `debounce()` function to `rafThrottle()`, a name that reflects its actual behavior (it throttles execution via `requestAnimationFrame`, it does not wait for inactivity like a classic debounce).
9. Updated WUISlider class version to `0.9`.
	- Replaced the `prev()`/`next()` animation loop, based on `setInterval` with fixed steps, with one based on `requestAnimationFrame` by elapsed time.
	- Renamed the internal `debounce()` function to `rafThrottle()`, a name that reflects its actual behavior (it throttles execution via `requestAnimationFrame`, it does not wait for inactivity like a classic debounce).
10. Updated WUIList class version to `0.10`.
	- Improved the button visualization in `stretch` mode when the row strip is closed.
11. Updated WUITable class version to `0.11`.
	- Added the `getSelectedIds()` method.
	- Added support for `.wui-icon` compatibility.
	- Fixed error: the row was not selected when `selectable` was `true` if the `onSelect` property was not a function.
	- Fixed error: the width assigned to a column was not respected when the table was `resizable`.
12. Updated WUIForm class version to `0.13`.
	- Added declarative HTML building support: `bodyItems`/`footerItems` properties and `buildHtml()` method.
	- Renamed the internal `debounce()` function to `rafThrottle()`, a name that reflects its actual behavior (it throttles execution via `requestAnimationFrame`, it does not wait for inactivity like a classic debounce).
13. Updated WUIFormat class version to `0.6`.
	- Fixed error: `Number.prototype.wuiToSizeString()` showed the `TB` unit for sizes in the gigabyte range. It now uses `B`, `KB`, `MB`, `GB` and `TB` as appropriate.
	- Fixed error: `Number.prototype.wuiToSizeString()` overrode the `prefix`/`sufix` options, which `wuiToString()` does not read, instead of `numberPrefix`/`numberSufix`, so a default number prefix or suffix showed up in sizes.
14. Updated WUIDatepicker class version to `0.13`.
	- Fixed error: with the `value` property blank, the visible year/month/day fields showed the current date even though no date was actually selected. `#refreshView()` painted those fields from `#targetDate` (the anchor date used for calendar navigation, which falls back to today when there is no `value`), without distinguishing that anchor from an actually chosen value.
15. Updated WUIColorpicker class version to `0.13`.
	- Renamed the internal `debounce()` function to `rafThrottle()`, a name that reflects its actual behavior (it throttles execution via `requestAnimationFrame`, it does not wait for inactivity like a classic debounce).
16. Updated WUIButton class version to `0.15`.
	- Added `blur()` method.

## [v0.14.1] - 2026-09-08

Features:

1. Added a `prepare` script to `package.json` so a git-tag install (`npm install github:wui-js/wuijs-main-lib#vX.Y.Z`) produces the same flattened file layout as an npm-registry install.
2. Updated the resource loader `wui.js`.
3. Updated WUIBody class version to `0.9`.
	- Added `button` and `script` suffix as a valid automatic mode suffixes (`auto=true`) for section ids in the `importSections()` method.
	- Fixed error in `prepare()` method.
4. Updated WUIIcon class version to `0.12`.
	- Added `stripe-fill` icon.
	- Added `stripe-color` icon.
	- Added `paypal-fill` icon.
	- Added `paypal-color` icon.

## [v0.14.0] - 2026-09-04

Features:

1. Updated the resource loader `wui.js`.
2. Updated WUIHead class version to `0.5`.
	- Added `addLink()` method.
	- Added `addScript()` method.
	- Added `addCss()` method.
	- Added `addJs()` method.
	- Added `addResources()` method.
3. Updated WUIBody class version to `0.8`.
	- Added `fieldset` suffix as a valid automatic mode suffix (`auto=true`) for section ids in the `importSections()` method.
4. Updated WUILanguage class version to `0.7`.
	- Added `<ol>`, `<strong>`, `<b>` and `<select>` HTML load elements.
5. Updated WUIIcon class version to `0.11`.
	- Added `credit-card-line` icon.
	- Added `credit-card-fill` icon.
	- Added `crown-line` icon.
	- Added `crown-fill` icon.
	- Added `hourglass-empty-line` icon.
	- Added `hourglass-bottom-line` icon.
	- Added `hourglass-middle-line` icon.
	- Added `hourglass-top-line` icon.
	- Added `arrow-circle-clockwise-line` icon.
	- Added `arrow-circle-counterclockwise-line` icon.
	- Added `arrow-circle-dual-clockwise-line` icon.
	- Added `arrow-circle-dual-counterclockwise-line` icon.
	- Added `calendar-check-line` icon.
	- Added `calendar-check-fill` icon.
	- Added `calendar-plus-line` icon.
	- Added `calendar-plus-fill` icon.
	- Added `calendar-dash-line` icon.
	- Added `calendar-dash-fill` icon.
	- Added `calendar-x-line` icon.
	- Added `calendar-x-fill` icon.
	- Renamed `cash-alt-fill` icon to `cash-alt-fill`.
6. Updated WUIModal class version to `0.11`.
	- Fixed error in CSS rules for footer buttons in mobile mode.
7. Updated WUIPaging class version to `0.10`.
	- Fixed error in `#index2target()` method: the received `index` parameter was ignored, always returning the current index's target instead of the requested one.
	- Fixed error in `select()` method: the internal target property now stores the value resolved from the dataset instead of the raw argument received (which could be numeric).
8. Updated WUITabs class version to `0.7`.
	- Added `--wui-tabs-tab-bordercolor-out` CSS var.
	- Added `--wui-tabs-tab-bordercolor-over` CSS var.
	- Added `--wui-tabs-tab-bordercolor-selected` CSS var.
	- Added `border` CSS style to display tab borders.
	- Added `fill`  CSS style to omit tab borders.
	- Added `curve` CSS style to accentuate the radius of the tab edges.
	- Moved `scroll` CSS style from the `.body` element to `.page`.
	- Added `dataTarget` property (default `"target"`) and the read-only `target` property, with the same index/target handling as `WUIPaging`.
	- Added `getIndex()`, `getTarget()`, `getTabs()` and `getPages()` methods.
	- The `select()` method now accepts a tab identifier (`string`) in addition to an index (`number`).
9. Updated WUIMenubar class version to `0.10`.
	- Fixed the starting position of the submenu in mobile mode.
10. Updated WUIList class version to `0.9`.
	- Added `--wui-list-cell-leftpadding` CSS var.
	- Added `--wui-list-cell-rightpadding` CSS var.
	- Renamed `--wui-list-button-hmargin` CSS var to `--wui-list-button-horizontalmargin`.
11. Updated WUITable class version to `0.10`.
	- Added `min-width: 0` to the `div.wui-table` CSS rule, so the element can shrink below its content's width when used as a flex item.
	- With `resizable: false`, a column's `width` is now applied as both `width` and `min-width` (before, only `width`, which `table-layout: auto` treats as a suggestion and compressed away): the requested widths are honored and the table scrolls horizontally inside `div.wui-table` when their sum exceeds the container. With `resizable: true` (default) `width` keeps acting as `max-width`, unchanged.
12. Updated WUIForm class version to `0.12`.
	- Added `--wui-form-label-inline-right` CSS var.
	- Added `.wui-form fieldset > :is(.text, .message).small` CSS rule for small texts below the data entry.
	- Added `.wui-form fieldset > .text:is(.left, .center, .right)`  CSS rule for text alignment.
	- Added `min-width: 0` to the `.wui-form fieldset` CSS rule: the browser's user agent stylesheet applies `min-inline-size: min-content` to `fieldset`, which floored the element at its content's min-content width — a wide child (e.g. a `.wui-table` with fixed column widths) made the fieldset, and everything around it, grow past the container's width.
13. Updated WUISelectpicker class version to `0.14`.
	- Renamed `--wui-selectpicker-viewinput-paddingleft` CSS var to `--wui-selectpicker-viewinput-leftpadding`.
14. Updated WUIDatepicker class version to `0.12`.
	- Renamed `--wui-datepicker-viewinput-paddingleft` CSS var to `--wui-datepicker-viewinput-leftpadding`.
15. Updated WUITimepicker class version to `0.12`.
	- Renamed `--wui-timepicker-viewinput-paddingleft` CSS var to `--wui-timepicker-viewinput-leftpadding`.
16. Updated WUISwitch class version to `0.10`.
	- Added `change` event to the `activated` property.
	- Added `change` event to the `toggle()` method.
17. Updated WUIButton class version to `0.14`.
	- Added `.wui-button > .wui-icon:is(.float-left, .float-right).mobile-disabled` CSS rule to disable in mobile mode.

## [v0.13.2] - 2026-07-22

Features:

1. Updated the resource loader `wui.js`.
2. Updated WUIBody class version to `0.7`.
	- Added `importSections()` method.
3. Updated WUIIcon class version to `0.10`.
	- Added `person-exclamation-line` icon.
	- Added `person-exclamation-fill` icon.
	- Added `person-gear-line` icon.
	- Added `person-gear-fill` icon.
4. Updated WUIModal class version to `0.10`.
	- Fixed in opening modal with the `page small` style. `open()` and `resposive()` methods forcing `height: auto` and a full-page `top` offset on mobile for the `page small` style, which prevented the box from being constrained to `--wui-modal-smallpage-box-height` and emerging from the bottom of the screen.
	- Fixed the mobile `under` effect (`.under` class, overlay dimming, and box squish animation) applying regardless of modal type. It now requires both the opening modal and the modal underneath to be `page` type and not `small`.
	- `onStartOpen` and `onStartClose` now cancel the opening/closing when they return exactly `false`.
5. Updated WUIMenubar class version to `0.9`.
	- Button tooltips now display a left-side tab, matching `WUITooltip`'s `.left` style, and adapt their width to the text content instead of using a fixed size.
	- Added `fixed` boolean property (default `false`) to fix the bar to the edge of the screen.
	- Added `nowrapTooltips` boolean property (default `false`) to keep tooltip text on a single line.
6. Updated WUIForm class version to `0.11`.
	- The scope of the `.hidden` rule was extended to `.field`, `text` and `.message`.
	- Added support for array-type inputs (`[name="...[]"]`). `getField()`, `getIcon()`, `getRightIcon()`, `getLabel()`, `getInput()`, `getData()`, `getText()`, `getValue()`, `setType()`, `setValue()`, `setData()`, `setText()`, `setEnabled()`, `focus()`, `blur()`, `change()` and `autosize()` now accept a `position` parameter (default `0`) to target a specific occurrence.
	- Removed dead CSS selectors that relied on a `.field.disabled` class never set by `setEnabled()` (date/time/select openers). The disabled label color now uses `label:has(~ input:disabled, ...)` instead of a JS-managed `.disabled` class; `setEnabled()` no longer toggles `.disabled` on the label or the input itself (the input already relied on the native `:disabled` selector).
7. Updated WUIButton class version to `0.13`.
	- Added `getText()` method.
	- Disabled state styling now relies on the native `:disabled`/`:enabled` pseudo-classes instead of a JS-managed `.disabled` class, simplifying `#setStyle()` and the `enabled` setter.

## [v0.13.1] - 2026-07-20

Features:

1. Updated the resource loader `wui.js`.
2. Updated WUIHead class version to `0.4`.
	- Refactored JS code.
3. Updated WUIBody class version to `0.6`.
	- Refactored JS code.
	- Forced camelCase naming for acronyms in public methods: `openURL()` → `openUrl()`.
4. Updated WUIIcon class version to `0.9`.
	- Added `mail-check-line`, `mail-check-fill`, `mail-exclamation-line` and `mail-exclamation-line` icons.
	- Refactored CSS code.
	- Fixed kebab-case naming on 11 color classes (`darkSlateGray`, `slateGrey`, `lightSlateGrey`, `aliceBlue`, `darkTurquoise`, `deepSkyBlue`, `dodgerBlue`, `cornflowerBlue`, `rebeccaPurple`, `darkViolet`, `deepPink`) → `dark-slate-gray`, `slate-grey`, `light-slate-grey`, `alice-blue`, `dark-turquoise`, `deep-sky-blue`, `dodger-blue`, `cornflower-blue`, `rebecca-purple`, `dark-violet`, `deep-pink`. **Breaking change**: HTML using the old class names must be updated.
5. Updated WUIFade class version to `0.5`.
	- Refactored JS code.
	- Replaced the exposed `_initClass()` static method with a static initialization block, run automatically on class evaluation.
6. Updated WUILoader class version to `0.7`.
	- Refactored JS code.
7. Updated WUITooltip class version to `0.6`.
	- Refactored JS code.
8. Updated WUIModal class version to `0.9`.
	- Refactored JS code.
	- Refactored CSS code.
	- Replaced the exposed `_initClass()` static method with a static initialization block, run automatically on class evaluation.
	- Fixed error in CSS scroll style.
9. Updated WUIPaging class version to `0.9`.
	- Fixed error in CSS scroll style.
10. Updated WUISlider class version to `0.8`.
	- Refactored JS code.
	- Refactored CSS code.
11. Updated WUITabs class version to `0.6`.
	- Refactored JS code.
	- Refactored CSS code.
	- Fixed error in CSS scroll style.
12. Updated WUIMenubar class version to `0.8`.
	- Refactored JS code.
	- Refactored CSS code.
	- Renamed `getButton()` method to `getButtonOptions()`: the method returns the button's options/configuration object, not a DOM element or button instance.
13. Updated WUIList class version to `0.8`.
	- Refactored JS code.
	- Refactored CSS code.
	- Fixed error in CSS scroll style.
14. Updated WUITable class version to `0.9`.
	- Refactored JS code.
	- Refactored CSS code.
	- Fixed error in CSS scroll style.
15. Updated WUIForm class version to `0.10`.
	- Refactored JS code.
	- Refactored CSS code.
	- Fixed error in text size in desktop and mobile mode.
	- Fixed error in CSS scroll style.
	- Added `closeKeyboard()` method.
	- Renamed `getRighticon()` method to `getRightIcon()` to force camelCase naming.
16. Updated WUIFormat class version to `0.5`.
	- Replaced the exposed `_initClass()` static method with a static initialization block, run automatically on class evaluation.
	- Forced camelCase naming for acronyms in public methods: `validateURL()` → `validateUrl()`, `validateURLList()` → `validateUrlList()`, `validateNID()` → `validateNid()`.
17. Updated WUISelectpicker class version to `0.13`.
	- Refactored JS code.
	- Refactored CSS code.
	- Added string property `name`.
	- Fixed error in text size in desktop and mobile mode.
	- Fixed error in CSS scroll style.
	- Removed `--wui-selectpicker-box-button-textsize` CSS var.
	- Replaced the exposed `_initClass()` static method with a static initialization block, run automatically on class evaluation.
	- `open()` now detects ancestor elements that clip content via `overflow: hidden|auto|scroll|clip` and reduces `maxOptions` so the full option list remains visible within the nearest clipping boundary, instead of only accounting for the viewport (desktop mode only).
	- Fixed `#loadBox()` scrolling to a `scrollTop` that was not aligned to a multiple of the option row height when centering the selected option, causing the topmost or bottommost visible option to appear clipped. The scroll position is now rounded to the nearest full row, leaving a consistent gap (matching the container's padding) before the first visible option.
18. Updated WUIDatepicker class version to `0.11`.
	- Refactored JS code.
	- Replaced the exposed `_initClass()` static method with a static initialization block, run automatically on class evaluation.
	- Added string property `name`.
19. Updated WUITimepicker class version to `0.11`.
	- Refactored JS code.
	- Refactored CSS code.
	- Added string property `name`.
	- Fixed error in CSS scroll style.
20. Updated WUIColorpicker class version to `0.12`.
	- Refactored JS code.
	- Refactored CSS code.
	- Added string property `name`.
	- Fixed error in CSS scroll style.
21. Updated WUISwitch class version to `0.9`.
	- Refactored JS code.
	- Added string property `name`.
	- Added boolean property `boolean`.
22. Updated WUIIntensity class version to `0.7`.
	- Refactored JS code.
	- Refactored CSS code.
	- Added string property `name`.
23. Updated WUIButton class version to `0.12`.
	- Refactored JS code.
	- Refactored CSS code.

## [v0.12.0] - 2026-06-24

Features:

1. Updated the resource loader `wui.js`.
2. Updated WUIScrolly class version to `0.7`.
	- Refactored CSS code.
3. Updated WUIIcon class version to `0.8`.
	- Refactored CSS code.
	- Fixed error in `gitlab-fill`, `gitlab-color`, `google-fill`, `google-color`, `googledrive-fill` and `googledrive-color` icons.
4. Updated WUILoader class version to `0.6`.
	- Refactored CSS code.
5. Updated WUITooltip class version to `0.5`.
	- Refactored CSS code.
6. Updated WUIModal class version to `0.8`.
	- Refactored CSS code.
	- Added scroll style support for the Firefox browser.
7. Updated WUIPaging class version to `0.8`.
	- Refactored CSS code.
	- Added scroll style support for the Firefox browser.
8. Updated WUISlider class version to `0.7`.
	- Refactored CSS code.
9. Updated WUITabs class version to `0.5`.
	- Refactored CSS code.
	- Added scroll style support for the Firefox browser.
10. Updated WUIMenubar class version to `0.7`.
	- Refactored CSS code.
11. Updated WUIList class version to `0.7`.
	- Refactored CSS code.
	- Added scroll style support for the Firefox browser.
12. Updated WUITable class version to `0.8`.
	- Refactored CSS code.
	- Added scroll style support for the Firefox browser.
13. Updated WUIForm class version to `0.9`.
	- Refactored CSS code.
	- Added scroll style support for the Firefox browser.
14. Updated WUISelectpicker class version to `0.12`.
	- Refactored CSS code.
	- Added scroll style support for the Firefox browser.
15. Updated WUIDatepicker class version to `0.10`.
	- Refactored CSS code.
16. Updated WUITimepicker class version to `0.10`.
	- Refactored CSS code.
	- Added scroll style support for the Firefox browser.
17. Updated WUIColorpicker class version to `0.11`.
	- Refactored CSS code.
	- Added scroll style support for the Firefox browser.
18. Updated WUISwitch class version to `0.8`.
	- Refactored CSS code.
19. Updated WUIIntensity class version to `0.6`.
	- Refactored CSS code.
20. Updated WUIButton class version to `0.11`.
	- Refactored CSS code.

## [v0.11.0] - 2026-06-12

Features:

1. Updated the resource loader `wui.js`.
2. WUICookie version class update to `0.5`.
	- Refactored JS code.
3. WUIBody version class update to `0.5`.
	- Refactored JS code.
4. WUILanguage version class update to `0.6`.
	- Refactored JS code.
5. WUIScrolly version class update to `0.6`.
	- Refactored JS code.
6. WUIIcon version class update to `0.7`.
	- Added `WUIIcon` class.
	- Fixed error in `claude-color` and `wuijs-color` icons.
7. WUIFade version class update to `0.4`.
	- Refactored JS code.
	- Fixed error in `in()` and `out()` methods when the `target` argument did not exist.
8. WUILoader version class update to `0.5`.
	- Refactored JS code.
9. WUITooltip version class update to `0.4`.
	- Refactored JS code.
	- Fixed error in tooltip positioning when the text has more than one line.
10. WUISlider version class update to `0.6`.
	- Refactored JS code.
11. WUITabs version class update to `0.4`.
	- Added `--wui-tabs-shadowcolor` CSS var.
	- Added `--wui-tabs-borderradius` CSS var.
	- Added `--wui-tabs-borderwidth` CSS var.
	- Added `--wui-tabs-bordercolor` CSS var.
	- Added `--wui-tabs-bgcolor` CSS var.
	- Added `--wui-tabs-scroll-bgcolor-out` CSS var.
	- Added `--wui-tabs-scroll-bgcolor-over` CSS var.
	- Added `--wui-tabs-tab-bgcolor-selected` CSS var.
	- Added `--wui-tabs-tab-iconcolor-selected` CSS var.
	- Added `--wui-tabs-tab-textcolor-selected` CSS var.
	- Deleted `--wui-tabs-tab-iconcolor-mobile` CSS var.
	- Added `layout` selection property.
	- Refactored JS code.
12. WUIMenubar version class update to `0.6`.
	- Added `centered` boolean property.
	- Added `separations` boolean property.
	- The closing visualization of the submenu in mobile mode has been improved.
	- Refactored JS code.
	- Fixed error in opening submenu in mobile mode.
13. WUIList version class update to `0.6`.
	- Refactored JS code.
14. WUITable version class update to `0.7`.
	- Refactored JS code.
15. WUIForm version class update to `0.8`.
	- Fixed a display error in the scroll style in mobile mode.
16. WUISelectpicker version class update to `0.11`.
	- Improved calculation of the selection box height based on the area available for deployment and the `openDirection` and `hidden` properties.
	- Fixed error in the execution of the `onChange` property in the "accept" button event, when the `autochange` property was true.
	- Fixed a display error in the scroll style.
17. WUIDatepicker version class update to `0.9`.
	- Fixed error in opening calendar.
18. WUIColorpicker version class update to `0.10`.
	- Fixed display error in the color list.
19. WUIButton version class update to `0.9`.
	- Added `--wui-button-mobile-submit-minwidth` CSS var.
	- Added method `getIcon()`.

## [v0.10.0] - 2026-06-03

Features:

1. Updated the resource loader `wui.js`.
2. WUIModal version class update to `0.7`.
	- Refactored JS code.
3. WUIPaging version class update to `0.7`.
	- Added boolean argument `instant` to `select` method.
	- Improved handling of out-of-view pages.
4. WUIForm version class update to `0.7`.
	- Adapted CSS for WUISelectpicker `0.10`.
	- Refactored JS code.
5. WUIFormat version class update to `0.4`.
	- Added `Number.prototype.wuiSetDefaults()` method.
	- Added `String.prototype.wuiSetDefaults()` method.
	- Added `Date.prototype.wuiSetDefaults()` method.
	- Updated TLDs list `String.prototype.wuiConstants.tlds` to version `20260602`.
	- Updated locales list `Date.prototype.wuiConstants.locales` to version `20250617`.
	- Refactored JS code.
6. WUISelectpicker version class update to `0.10`.
	- Added `onClose` function property.
	- Added fade-in and fade-out effect to the opening and closing of the selection box in mobile and hidden mode.
	- Fixed error of option values load ​​from pre-existing html elements.
	- Fixed error in z-index priority of the overlay element.
	- Refactored JS code.
7. WUIDatepicker version class update to `0.8`.
	- Added `hidden` boolean property.
	- Added `onClose` function property.
	- Refactored JS code.
8. WUITimepicker version class update to `0.9`.
	- Added `hidden` boolean property.
	- Added `onClose` function property.
	- Refactored JS code.
9. WUIColorpicker version class update to `0.9`.
	- Added `hidden` boolean property.
	- Added `onClose` function property.
	- Refactored JS code.
10. WUISwitch version class update to `0.7`.
	- Refactored JS code.
11. WUIIntensity version class update to `0.5`.
	- Refactored JS code.
12. WUIButton version class update to `0.9`.
	- Refactored JS code.

## [v0.9.2] - 2026-05-28

Features:

1. Review WUISelectpicker class to `0.9`.

## [v0.9.1] - 2026-05-28

Features:

1. Review WUISelectpicker class to `0.9`.

## [v0.9.0] - 2026-05-28

Features:

1. Updated the resource loader `wui.js`.
2. WUISelectpicker version class update to `0.9`.
	- Fixed error in loading component options based on previously loaded `<select>` elements.

## [v0.8.1] - 2026-05-28

Features:

1. Updated the resource loader `wui.js`.
2. WUIPaging version class update to `0.6`.
	- Improved handling of out-of-view pages.

## [v0.8.0] - 2026-05-26

Features:

1. Updated the resource loader `wui.js`.
2. WUILanguage version class update to `0.6`.
	- Added `callback` parameter to the `load()` method.
	- Fixed `refresh()` method error.
3. WUIIcon version class update to `0.5`.
	- Added `.print-line` icon.
	- Added `.print-fill` icon.
	- Added `.threedots-horizontal` icon.
	- Added `.threedots-vertical` icon.
	- Added `.blockquote-left-line` icon.
	- Added `.blockquote-right-line` icon.
	- Added `.code-line` icon.
	- Added `.code-slash-line` icon.
4. WUIModal version class update to `0.6`.
	- Updated CSS variables values in `.root.css` file.
	- The horizontal padding in the modal title was updated for greater visibility.
5. WUIPaging version class update to `0.5`.
	- Updated CSS variables values in `.root.css` file.
6. WUIList version class update to `0.5`.
	- Updated CSS variables values in `.root.css` file.
7. WUITable version class update to `0.6`.
	- Updated CSS variables values in `.root.css` file.
8. WUIForm version class update to `0.6`.
	- Updated CSS variables values in `.root.css` file.
	- Added `getRighticon()` method.
9. WUISelectpicker version class update to `0.8`.
	- Added `required` boolean property.
	- Added `hidden` boolean property.
	- Added `autochange` boolean property.
	- Added `textClass` text option.
	- Renamed `--wui-selectpicker-box-button-bordercolor` CSS var to `--wui-selectpicker-mobile-box-button-bordercolor`.
	- Added `--wui-selectpicker-box-button-maxwidth` CSS var.
	- Added `--wui-selectpicker-box-button-height` CSS var.
	- Added `--wui-selectpicker-box-button-borderwidth` CSS var.
	- Added `--wui-selectpicker-box-button-bordercolor-out` CSS var.
	- Added `--wui-selectpicker-box-button-bordercolor-over` CSS var.
	- Added `--wui-selectpicker-box-button-bgcolor-out` CSS var.
	- Added `--wui-selectpicker-box-button-bgcolor-over` CSS var.
	- Added `--wui-selectpicker-box-button-horizpadding` CSS var.
	- Added `--wui-selectpicker-box-button-vertpadding` CSS var.
	- Added `--wui-selectpicker-box-button-textsize` CSS var.
	- Renamed method `refresh` to `setOptions`.
	- Updated CSS variables values in `.root.css` file.
10. WUITimepicker version class update to `0.8`.
	- Updated CSS variables values in `.root.css` file.
11. WUIColorpicker version class update to `0.8`.
	- Updated CSS variables values in `.root.css` file.
12. WUIButton version class update to `0.8`.
	- Optimized `init()` method.
	- Fixed error loading the `textData` property.

## [v0.7.1] - 2026-05-16

Features:

1. Updated the resource loader `wui.js`.
2. WUIBody version class update to `0.4`.
	- Added `isCompleted()` method.
3. WUILanguage version class update to `0.4`.
	- Fixed `load()` method error.
4. WUIIcon version class update to `0.5`.
	- Renamed `.columnsgap-line` icon to `.columns-gap-line`.
	- Added `.columns-line` icon.
	- Added `.columns-x2-line` icon.
	- Added `.columns-x3-line` icon.
	- Added `.grid3x2-gap-line` icon.
	- Added `.grid3x3-gap-line` icon.
	- Added `.leftbar-line` icon.
	- Added `.leftbar-fill` icon.
	- Added `.rightbar-line` icon.
	- Added `.rightbar-fill` icon.
5. WUIMenubar version class update to `0.5`.
	- Added `hiddenPassiveBorder` boolean property, to hide the passive border of the main bar.
	- Added `--wui-menubar-shadowopacity` CSS var.
	- Added `--wui-menubar-bar-borderradius` CSS var.
	- Added `--wui-menubar-bar-button-borderradius` CSS var.
	- Added `--wui-menubar-submenu-borderradius` CSS var.
	- Added `--wui-menubar-submenu-button-borderradius` CSS var.
	- Added `--wui-menubar-mobile-bar-bgcolor-top` CSS var.
	- Added `--wui-menubar-mobile-bar-bgcolor-bottom` CSS var.
	- Removed `--wui-menubar-borderradius` CSS var.
6. WUISelectpicker version class update to `0.7`.
	- Added `options` array property.
	- Added `boxAlign` string property. Values: `"left"`, `"center"`, `"right"`.
	- Added `viewicon` boolean property, to show the icons of the selected option.
	- Added `viewtest` boolean property, to show the texts of the selected option.
	- Renamed `loadOptions` method to `refresh`.
	- Renamed `icon` option property to `iconClass`.
	- Renamed `--wui-selectpicker-bordercolor` CSS var to `--wui-selectpicker-bordercolor-out`.
	- Added `--wui-selectpicker-bordercolor-over` CSS var.
	- Added `--wui-selectpicker-bordercolor-disabled` CSS var.
	- Added `--wui-selectpicker-viewicon-iconsize` CSS var.
	- Added `--wui-selectpicker-viewicon-icongap` CSS var.
	- Added `--wui-selectpicker-viewicon-iconcolor` CSS var.
	- Added `--wui-selectpicker-box-shadowopacity` CSS var.
	- Added `--wui-selectpicker-box-width` CSS var.
	- Fixed an error in the display of the box when there are no options.
	- Fixed an error in the use of the icon option.
	- Fixed an error in the cancel action on mobile devices.
7. WUIDatepicker version class update to `0.7`.
	- Renamed `--wui-datepicker-bordercolor` CSS var to `--wui-datepicker-bordercolor-out`.
	- Added `--wui-datepicker-bordercolor-over` CSS var.
	- Added `--wui-datepicker-bordercolor-disabled` CSS var.
	- Added `--wui-datepicker-box-shadowopacity` CSS var.
8. WUITimepicker version class update to `0.7`.
	- Renamed `--wui-timepicker-bordercolor` CSS var to `--wui-timepicker-bordercolor-out`.
	- Added `--wui-timepicker-bordercolor-over` CSS var.
	- Added `--wui-timepicker-bordercolor-disabled` CSS var.
	- Added `--wui-timepicker-box-shadowopacity` CSS var.
9. WUIColorpicker version class update to `0.7`.
	- Added `--wui-colorpicker-box-shadowopacity` CSS var.

## [v0.7.0] - 2026-05-14

Features:

1. Updated the resource loader `wui.js`.
2. WUIButton version class update to `0.7`.
	- Fixed an error in overwriting the `iconClass`, `textClass`, `text` and `textData` properties when the HTML element was constructed.

## [v0.6.2] - 2026-05-08

Features:

1. Updated the resource loader `wui.js`.
2. WUIDatepicker version class update to `0.6`.
	- Fixed an error in the selector date box position on mobile devices.
3. WUITimepicker version class update to `0.6`.
	- Fixed an error in the selector time box position on mobile devices.
4. WUIColorpicker version class update to `0.6`.
	- Fixed an error in the selector color box position on mobile devices.

## [v0.6.1] - 2026-05-06

Features:

1. Release of the official documentation site for WUI/JS: [https://docs.wuijs.dev](https://docs.wuijs.dev)
2. Updated the resource loader `wui.js`.
3. WUIIcon version class update to `0.4`.
	- Added `.copy-line` icon.
	- Added `.copy-fill` icon.
	- Added `.sun-line` icon.
	- Added `.sun-fill` icon.
4. WUISelectpicker version class update to `0.6`.
	- Improved `onChange` event to trigger later on mobile devices (upon pressing the OK button) and immediately on desktop browsers.
5. WUIButton version class update to `0.6`.
	- Added the `selected` argument of `boolean` type to the `onClick` and `onDblClick` parameters.
	- Modified set of properties `textClass`, `textData`, `iconClass` and `iconImage` to update HTML button construction.
	- Modified set of properties `submit`, `warning` and `flat` to update button CSS styles.

## [v0.6.0] - 2026-05-01

Features:

1. Updated the resource loader `wui.js`.
2. WUIBody version class update to `0.3`.
	- Added `destroy()` method.
3. WUILanguage version class update to `0.3`.
	- Added `destroy()` method.
4. WUIScrolly version class update to `0.5`.
	- Added `.root.css` file with CSS default variable values.
	- Added `destroy()` method.
	- Updated `init()` method to store document-level event handler references for proper cleanup.
5. WUIIcon version class update to `0.3`.
	- Added `.root.css` file with CSS default variable values.
	- Added `.exclamation-octagon-line` icon.
	- Added `.warning-octagon-line` icon.
	- Added `.exclamation-octagon-fill` icon.
	- Added `.warning-octagon-fill` icon.
	- Added `.x-triangle-line` icon.
	- Added `.close-triangle-line` icon.
	- Added `.error-triangle-line` icon.
	- Added `.x-triangle-fill` icon.
	- Added `.close-triangle-fill` icon.
	- Added `.error-triangle-fill` icon.
	- Added `.claude-fill` icon.
	- Added `.claude-color` icon.
6. WUIFade version class update to `0.3`.
	- Added `.root.css` file with CSS default variable values.
7. WUILoader version class update to `0.4`.
	- Added `.root.css` file with CSS default variable values.
	- Added `destroy()` method.
8. WUITooltip version class update to `0.3`.
	- Added `.root.css` file with CSS default variable values.
	- Added `destroy()` method.
	- Updated `init()` method to store event handler references per element for proper cleanup.
9. WUIModal version class update to `0.5`.
	- Added `.root.css` file with CSS default variable values.
	- Fixed an error in the custom webkit scrollbar style (`scrollbar-color` conflict and `:is()` pseudo-selector incompatibility).
10. WUIPaging version class update to `0.4`.
	- Added `.root.css` file with CSS default variable values.
	- Added `destroy()` method.
	- Fixed an error in the custom webkit scrollbar style (`scrollbar-color` conflict and `:is()` pseudo-selector incompatibility).
11. WUISlider version class update to `0.5`.
	- Added `.root.css` file with CSS default variable values.
	- Added `destroy()` method.
	- Updated `load()` method to store document-level event handler references per slide for proper cleanup.
12. WUITabs version class update to `0.3`.
	- Added `.root.css` file with CSS default variable values.
	- Added `destroy()` method.
13. WUIMenubar version class update to `0.4`.
	- Added `.root.css` file with CSS default variable values.
	- Fixed an error in loading the style of disabled buttons on the menu bar (`--wui-menubar-bar-button-textcolor-disabled`).
	- Fixed `destroy()` method: root element was not removed from DOM.
14. WUIList version class update to `0.4`.
	- Added `.root.css` file with CSS default variable values.
	- Fixed an error in the custom webkit scrollbar style (`scrollbar-color` conflict and `:is()` pseudo-selector incompatibility).
15. WUITable version class update to `0.5`.
	- Added `.root.css` file with CSS default variable values.
	- Added `--wui-table-column-bordercolor-disabled` CSS var.
	- Added `--wui-table-row-bordercolor-disabled` CSS var.
	- Fixed an error in the custom webkit scrollbar style (`scrollbar-color` conflict and `:is()` pseudo-selector incompatibility).
16. WUIForm version class update to `0.5`.
	- Added `.root.css` file with CSS default variable values.
	- Added `destroy()` method.
	- Updated `#darkModeListener()` to store observer and media query handler references for proper cleanup.
	- Fixed an error in the custom webkit scrollbar style (`scrollbar-color` conflict and `:is()` pseudo-selector incompatibility).
17. WUISelectpicker version class update to `0.5`.
	- Added `.root.css` file with CSS default variable values.
	- Updated `#darkModeListener()` to store observer and media query handler references for proper cleanup.
	- Updated `destroy()` method to disconnect the dark mode observer and media query listener.
	- Fixed an error in loading the style of the options borders (`--wui-selectpicker-box-option-bordercolor-out`).
	- Fixed an error in the custom webkit scrollbar style (`scrollbar-color` conflict and `:is()` pseudo-selector incompatibility).
18. WUIDatepicker version class update to `0.5`.
	- Added `.root.css` file with CSS default variable values.
	- Updated `#darkModeListener()` to store observer and media query handler references for proper cleanup.
	- Updated `destroy()` method to disconnect the dark mode observer and media query listener.
19. WUITimepicker version class update to `0.5`.
	- Added `.root.css` file with CSS default variable values.
	- Updated `#darkModeListener()` to store observer and media query handler references for proper cleanup.
	- Updated `destroy()` method to disconnect the dark mode observer and media query listener.
	- Fixed an error in the custom webkit scrollbar style (`scrollbar-color` conflict and `:is()` pseudo-selector incompatibility).
20. WUIColorpicker version class update to `0.5`.
	- Added `.root.css` file with CSS default variable values.
	- Updated `#darkModeListener()` to store observer and media query handler references for proper cleanup.
	- Updated `destroy()` method to disconnect the dark mode observer and media query listener.
	- Fixed an error in the custom webkit scrollbar style (`scrollbar-color` conflict and `:is()` pseudo-selector incompatibility).
21. WUISwitch version class update to `0.6`.
	- Added `.root.css` file with CSS default variable values.
22. WUIIntensity version class update to `0.4`.
	- Added `.root.css` file with CSS default variable values.
	- Fixed an error in loading the style in disabled state (`--wui-menubar-bar-button-textcolor-disabled`).
23. WUIButton version class update to `0.5`.
	- Added `.root.css` file with CSS default variable values.
	- Added `destroy()` method.
	- Added `--wui-button-default-borderwidth` CSS var.
	- Added `--wui-button-default-horizpadding` CSS var.
	- Added `--wui-button-default-vertpadding` CSS var.
	- Added `--wui-button-mobile-default-minwidth` CSS var.
	- Fixed an error in loading the style of submit buttons in selected state (`--wui-button-submit-bgcolor-selected`) and disabled state (`--wui-button-submit-bgcolor-disabled`).

## [v0.5.2] - 2026-04-19

Features:

1. Updated the resource loader `wui.js`.
2. WUIModal version class update to `0.4`.
	- Added `--wui-modal-mobile-page-box-topmargin` CSS var to improve compatibility with iPhone screens.
	- Added `--wui-modal-mobile-page-box-borderradius-maximized` CSS var to improve compatibility with iPhone screens.
	- Fixed bug in the `close()` method where the underlying modal was not resized when the current modal was closed.
3. WUIMenubar version class update to `0.3`.
	- Added `compacted` boolean property.
	- Added `--wui-menubar-mobile-bar-horizpadding` CSS var to improve compatibility with iPhone screens.
	- Added `--wui-menubar-mobile-bar-vertpadding` CSS var to improve compatibility with iPhone screens.
4. WUISelectpicker version class update to `0.4`.
	- Improved `init()` method for support of empty HTML elements.
5. WUIDatepicker version class update to `0.4`.
	- Improved `init()` method for support of empty HTML elements.
6. WUITimepicker version class update to `0.4`.
	- Improved `init()` method for support of empty HTML elements.
7. WUIColorpicker version class update to `0.4`.
	- Improved `init()` method for support of empty HTML elements.
8. WUISwitch version class update to `0.5`.
	- Improved `init()` method for support of empty HTML elements.
9. WUIIntensity version class update to `0.2`.
	- Improved `init()` method for support of empty HTML elements.
10. WUIButton version class update to `0.4`.
	- Added `textClass` string property.
	- Added `textData` map property.
	- Added `iconClass` string property.
	- Added `iconImage` string property.
	- Added `submit` boolean property.
	- Added `warning` boolean property.
	- Added `flat` boolean property.
	- Improved `init()` method for support of empty HTML elements.

## [v0.5.1] - 2026-04-09

Features:

1. Updated the resource loader `wui.js`.

## [v0.5.0] - 2026-04-09

Features:

> [!NOTE]
> The owner of the official repository changed from **@wuijsproject** to **@wui-js** in order to have integrity between the GitHub and NPM accounts.

1. Enable installation via NPM.
2. Change the name of the repository from `wuijs-lib` to `wuijs-main-lib` so that the paths for the installation methods via GitHub and NPM were analogous.
3. Change the name of the source directory from `src/wui` to `src/wui-js/main` to support integration with other libraries of the WUI/JS project.
4. Updated the resource loader `wui.js`.

## [v0.4.0] - 2026-03-20

Features:

1. Renamed source directories and files to lowercase (e.g. `src/WUI/Slider/WUISlider-0.3.js` → `src/wui/slider/wui-slider-0.4.js`).
2. Added simple loading scripts `wui.js`.
3. WUICookie version class update to `0.4`.
	- Renamed the directory and files to lowercase.
	- Fixed bug in the `get()` method where a leading space in the cookie string caused an off-by-one error, returning `=value` instead of `value`.
4. WUIHead version class update to `0.3`.
	- Renamed the directory and files to lowercase.
5. WUIBody version class update to `0.3`.
	- Renamed the directory and files to lowercase.
6. WUILanguage version class update to `0.3`.
	- Renamed the directory and files to lowercase.
7. WUIScrolly version class update to `0.4`.
	- Renamed the directory and files to lowercase.
8. WUIIcon version class update to `0.2`.
	- Renamed the directory and files to lowercase.
	- Fixed typo in CSS icon class names: `excamation` → `exclamation` (affected classes: `exclamation-line`, `exclamation-lg-line`, `exclamation-circle-line`, `exclamation-circle-fill`, `exclamation-triangle-line`, `exclamation-triangle-fill`).
9. WUIFade version class update to `0.2`.
	- Renamed the directory and files to lowercase.
10. WUILoader version class update to `0.3`.
	- Renamed the directory and files to lowercase.
11. WUITooltip version class update to `0.2`.
	- Renamed the directory and files to lowercase.
12. WUIModal version class update to `0.3`.
	- Renamed the directory and files to lowercase.
	- Added a dedicated `.overlay` child element to handle the overlay background, replacing the previous approach based on the `.over` CSS class.
	- Fixed mobile page modal animation by correcting the `top` position calculation on the underlying modal when stacking.
	- Fixed bug in the `.slide` class for mobile page modals in the responsive media query.
13. WUIPaging version class update to `0.3`.
	- Renamed the directory and files to lowercase.
14. WUISlider version class update to `0.4`.
	- Renamed the directory and files to lowercase.
15. WUITabs version class update to `0.2`.
	- Renamed the directory and files to lowercase.
16. WUIMenubar version class update to `0.2`.
	- Renamed the directory and files to lowercase.
17. WUIList version class update to `0.3`.
	- Renamed the directory and files to lowercase.
18. WUITable version class update to `0.4`.
	- Renamed the directory and files to lowercase.
19. WUIForm version class update to `0.4`.
	- Renamed the directory and files to lowercase.
20. WUIFormat version class update to `0.3`.
	- Renamed the directory and files to lowercase.
21. WUISelectpicker version class update to `0.3`.
	- Renamed the directory and files to lowercase.
22. WUIDatepicker version class update to `0.3`.
	- Renamed the directory and files to lowercase.
23. WUITimepicker version class update to `0.3`.
	- Renamed the directory and files to lowercase.
24. WUIColorpicker version class update to `0.3`.
	- Renamed the directory and files to lowercase.
25. WUISwitch version class update to `0.4`.
	- Renamed the directory and files to lowercase.
26. WUIIntensity version class update to `0.2`.
	- Renamed the directory and files to lowercase.
27. WUIButton version class update to `0.3`.
	- Renamed the directory and files to lowercase.

## [v0.3.0] - 2026-02-09

Features:

1. Changed the name of the WUICheckbox class from version 0.2 to WUISwitch version 0.3.
2. WUICookie version class update to `0.3`.
	- Added `encode()` method.
	- Added a `string` return type to the `set()` method with the encoded cookie.
	- Changed the `max-age` statement by `expires` in the cookie encoding..
3. WUIScrolly version class update to `0.3`.
	- Changed `--wui-scrolly-paging-bgcolor` to `--wui-scrolly-paging-bgcolor-hidden` CSS var.
	- Added `--wui-scrolly-paging-bgcolor-visible` CSS var.
4. WUISlider version class update to `0.3`.
	- Changed `--wui-slider-dot-bgcolor` to `--wui-slider-paging-bgcolor-hidden` CSS var.
	- Changed `--wui-slider-dot-bgcolor-selected` to `--wui-slider-paging-bgcolor-visible` CSS var.
	- Removed `--wui-slider-dots-bgcolor` CSS var.
5. WUITable version class update to `0.3`.
	- Added `resetPaging` property.
	- Added filler column to maintain table width.
6. WUIForm version class update to `0.3`.
	- Added compatibility with WUISwitch version 0.3.
	- Added "fill" form style.
7. WUIFormat version class update to `0.3`.
	- Added `wuiDayName()` method to the `Date` data type.
	- Added `wuiMonthName()` method to the `Date` data type.

## [v0.2.0] - 2025-12-01

Features:

1. Inclusion of [Documentation](https://github.com/wui-js/wuijs-main-lib/blob/main/docs/README-en.md).
2. Added WUIMenubar class version `0.1`.
3. Added WUIIntensity class version `0.1`.
4. WUICookie version class update to `0.2`.
	- Added support for private values.
	- Added the `remove()` method, which allows removing a cookie by its name.
	- Fixed bug in the `remove()` method.
5. WUIHead version class update to `0.2`.
	- Improved code to prevent XSS attacks.
	- Fixed bug to ensure DOM element references.
6. WUIBody version class update to `0.2`.
	- Added support for private values.
7. WUILanguage version class update to `0.2`.
	- Changed the default value of the `lang` property by `"en"`.
	- Added support for private values.
	- Added the `mode` property, to support files in JS and JSON format.
	- Added the `refresh()` method, which allows updating the content of a specific HTML element.
	- Removed global constant `languages` and replaced with a variable definition, optional and external to the class, which is assigned using the `onLoad()` property (see implementation example in [Documentation](https://github.com/wui-js/wuijs-main-lib/blob/main/docs/classes/language/wui-language-en.md)).
8. WUIScrolly version class update to `0.2`.
	- Added support for private values.
	- Added `.fadein-top` alias to the style class `fadein-up`.
	- Added `direction` property.
	- Added `sceneIndex`, `sceneStep` and `sceneProgress` arguments were added to the `onMove()` property.
9. WUILoader version class update to `0.2`.
	- Added support for private values.
	- Fixed bug in `init()` method.
10. WUIModal version class update to `0.2`.
	- Added support for private values.
	- Added `destroy()` method.
	- Fixed bug in drag event when maximizing and closing a page-style modal using the `mousedown` event, enabling it only when the left mouse button remains pressed.
11. WUIPaging version class update to `0.2`.
	- Added support for private values.
	- Added `destroy()` method.
12. WUISlider version class update to `0.2`.
	- Added support for private values.
	- Fixed bug in drag event when moving a scene using the `mousedown` event, enabling it only when the left button remains pressed.
	- Fixed bug in `load()` method.
13. WUIList version class update to `0.2`.
	- Added support for paging.
	- Added `destroy()` method.
	- Added `--wui-list-shadowcolor` CSS var.
	- Renamed the `first()` method to `firstPage()`.
	- Renamed the `last()` method to `lastPage()`.
	- Renamed the `prev()` method to `prevPage()`.
	- Renamed the `next()` method to `nextPage()`.
	- Renamed the `isPrevEnable()` method to `hasPrevPage()`.
	- Renamed the `isNextEnable()` method to `hasNextPage()`.
	- Fixed bug in drag event when opening and closing the button bar of each row using the `mousedown` event, enabling it only when the left mouse button remains pressed.
14. WUITable version class update to `0.2`.
	- Added support for private values.
	- Added support for light/dark CSS formatting.
	- Added `destroy()` method.
	- Added `--wui-table-shadowcolor` CSS var.
	- Renamed the `first()` method to `firstPage()`.
	- Renamed the `last()` method to `lastPage()`.
	- Renamed the `prev()` method to `prevPage()`.
	- Renamed the `next()` method to `nextPage()`.
	- Renamed the `isPrevEnable()` method to `hasPrevPage()`.
	- Renamed the `isNextEnable()` method to `hasNextPage()`.
15. WUIForm version class update to `0.2`.
	- Added support for private values.
	- Added support for light/dark CSS formatting.
	- Added `getIcon()` method.
	- Added `--wui-form-message-shadowcolor` CSS var.
16. WUIFormat version class update to `0.2`.
	- Added support for `Windows Phone` in the `getOS()` and `getMobileOS()` methods.
	- Added error handling to the `wuiToString()` method.
17. WUISelectpicker version class update to `0.2`.
	- Added support for private values.
	- Added support for light/dark CSS formatting.
	- Added `text` get property.
	- Added `destroy()` method.
	- Added `--wui-selectpicker-box-shadowcolor` CSS var.
	- Added relative positioning to the HTML element.
	- Fixed bug to load the `value` property when instantiating the object.
	- Fixed bug to ensure HTML element references of type `HTMLInputElement`.
	- Fixed bug in private method `#addHTMLOption()`.
	- Deprecated `getValue()` method, replaced by the read-only `value` property.
	- Deprecated `getText()` method, replaced by the read-only `text` property.
18. WUIDatepicker version class update to `0.2`.
	- Added support for private values.
	- Added support for light/dark CSS formatting.
	- Added `destroy()` method.
	- Added `--wui-datepicker-box-shadowcolor` CSS var.
	- Added relative positioning to the HTML element.
	- Fixed bug to load the `value` property when instantiating the object.
	- Fixed bug to ensure HTML element references of type `HTMLInputElement`.
19. WUITimepicker version class update to `0.2`.
	- Added support for private values.
	- Added support for light/dark CSS formatting.
	- Added `destroy()` method.
	- Added `--wui-timepicker-box-shadowcolor` CSS var.
	- Added relative positioning to the HTML element.
	- Fixed bug to load the `value` property when instantiating the object.
	- Fixed bug to ensure HTML element references of type `HTMLInputElement`.
20. WUIColorpicker version class update to `0.2`.
	- Added support for private values.
	- Added support for light/dark CSS formatting.
	- Added `destroy()` method.
	- Added `--wui-colorpicker-box-shadowcolor` CSS var.
	- Added relative positioning to the HTML element.
	- Fixed bug to ensure HTML element references of type `HTMLInputElement`.
21. WUICheckbox version class update to `0.2`.
	- Added support for private values.
	- Fixed bug in drag event when selecting and deselecting the checkbox using the `mousedown` event, enabling it only when the left button remains pressed.
	- Fixed bug to ensure HTML element references of type `HTMLInputElement`.
22. WUIButton version class update to `0.2`.
	- Added support for private values.
	- Added `onDblClick` property.
	- Fixed bug to ensure HTML element references of type `HTMLButtonElement`.

## [v0.1.0] - 2024-05-01

Features:

1. Release version.
