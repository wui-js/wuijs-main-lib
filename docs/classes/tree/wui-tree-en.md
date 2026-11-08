[English](wui-tree-en.md) | [Español](wui-tree-es.md)

[wuijs-main-lib](../../README-en.md)

# WUITree

Version: `0.3`

Component for the implementation of collapsible node trees. Renders the tree from an array of objects and animates branch opening and closing with height transitions.

## Sources

| Type | File |
|:----:| ------- |
| JS   | [src/wui-js/main/tree/wui-tree-0.3.js](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/tree/wui-tree-0.3.js) |
| CSS  | [src/wui-js/main/tree/wui-tree-0.3.css](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/tree/wui-tree-0.3.css) |
| CSS  | [src/wui-js/main/tree/wui-tree-0.3.root.css](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/tree/wui-tree-0.3.root.css) |

## Constructor

| Type    | Description |
| ------- | ----------- |
| WUITree | `WUITree([properties])`<br><br>Parameters:<br>**• properties:** `object` *optional* |

## Properties

| Property | Type       | Default value | Description |
| -------- | ---------- | ------------- | ----------- |
| selector | `string`   | `".wui-tree"` | (get/set)<br><br>CSS selector that defines the HTML container element where the tree is rendered. |
| nodes    | `array`    | `[]`          | (get/set)<br><br>Array of tree nodes. See [Node options](#node-options). |
| target   | `string`   | `null`        | (get/set)<br><br>Identifier of the node whose branch is opened when `print()` is called. |
| onClick  | `function` | `null`        | (get/set)<br><br>Function executed when clicking a node that does not define its own `onClick` function. It receives the node identifier, whether it is a leaf (`boolean`) and whether it is open (`boolean`). |

## Methods

| Method      | Return type | Description |
| ----------- | ----------- | ----------- |
| init        | `void`      | `init()`<br><br>Initializes the object. Calls `print()` if `nodes` is not empty. |
| print       | `void`      | `print()`<br><br>Renders the tree inside the container, assigns the click events and opens the branch of the `target` node if defined. |
| expandAll   | `void`      | `expandAll()`<br><br>Opens every branch immediately, without transition. |
| collapseAll | `void`      | `collapseAll()`<br><br>Closes every branch immediately, without transition. |

<a name="node-options"></a>

## Node options

| Option    | Type       | Description |
| --------- | ---------- | ----------- |
| id        | `string`   | Node identifier. |
| text      | `string`   | Node text. |
| nodes     | `array`    | Child nodes. A node with children is a branch; without children, a leaf. |
| iconClass | `string`   | CSS class of the node icon. |
| iconImage | `string`   | Image URL of the node icon. |
| iconType  | `string`   | Built-in icon.<br><br>Values:<br>• `"folder"`<br>• `"file"`<br><br>The first icon option defined in the order `iconClass`, `iconImage`, `iconType` is applied. |
| opened    | `boolean`  | Defines whether the branch is shown open when rendered. |
| enabled   | `boolean`  | When `false` the node is shown with the `disabled` class and ignores clicks. |
| onClick   | `function` | Node's own function, which replaces the object's `onClick` function. |

## CSS Variables

| Variable                             | Description |
| ------------------------------------ | ----------- |
| `--wui-tree-node-borderradius`       | Border radius of the node. |
| `--wui-tree-node-borderwidth`        | Border width of the node. |
| `--wui-tree-node-bordercolor-out`    | Border color of the node in normal state. |
| `--wui-tree-node-bordercolor-over`   | Border color of the node in hover/focus state. |
| `--wui-tree-node-bgcolor-out`        | Background color of the node in normal state. |
| `--wui-tree-node-bgcolor-over`       | Background color of the node in hover/focus state. |
| `--wui-tree-node-horizontalpadding`  | Horizontal padding of the node. |
| `--wui-tree-node-verticalpadding`    | Vertical padding of the node. |
| `--wui-tree-node-iconsize`           | Icon size of the node. |
| `--wui-tree-node-iconcolor-out`      | Icon color of the node in normal state. |
| `--wui-tree-node-iconcolor-over`     | Icon color of the node in hover/focus state. |
| `--wui-tree-node-iconcolor-disabled` | Icon color of the node in disabled state. |
| `--wui-tree-node-textcolor-out`      | Text color of the node in normal state. |
| `--wui-tree-node-textcolor-over`     | Text color of the node in hover/focus state. |
| `--wui-tree-node-textcolor-disabled` | Text color of the node in disabled state. |
| `--wui-tree-node-textsize`           | Text size of the node. |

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

.my-tree {}

.output {
	font-family: monospace;
}
```

HTML header:

```html
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/tree/wui-tree-0.3.root.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/tree/wui-tree-0.3.css">
<script type="text/javascript" src="/libraries/wui-js/main/tree/wui-tree-0.3.js"></script>
```

HTML code:

```html
<nav>
	<div class="wui-tree my-tree"></div>
	<div class="output"></div>
</nav>
```

JS code:

```js
const init = () => {
	const output = document.body.querySelector(".output");
	const tree = new WUITree({
		selector: ".wui-tree.my-tree",
		nodes: [
			{ id: "docs", text: "Documents", iconType: "folder", opened: true, nodes: [
				{ id: "readme", text: "README.md", iconType: "file" },
				{ id: "changelog", text: "CHANGELOG.md", iconType: "file" }
			]},
			{ id: "src", text: "src", iconType: "folder", nodes: [
				{ id: "main", text: "main.js", iconType: "file" },
				{ id: "legacy", text: "legacy.js", iconType: "file", enabled: false }
			]}
		],
		//target: null,
		onClick: (id, isLeaf, isOpen) => {
			output.textContent = `Click - node: ${id}, leaf: ${isLeaf}, open: ${isOpen}`;
		}
	});
	tree.init();
}

window.addEventListener("DOMContentLoaded", init);
```

> [!IMPORTANT]
> If the selector does not match any element, `print()` does not render the tree.

> [!TIP]
> You can check this working example at the link: [http://docs.wuijs.dev/pages/docs/home/?id=wuijs-demos-main-tree-basic&lang=en](http://docs.wuijs.dev/pages/docs/home/?id=wuijs-demos-main-tree-basic&lang=en).
