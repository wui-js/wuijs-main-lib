[English](wui-tree-en.md) | [Español](wui-tree-es.md)

[wuijs-main-lib](../../README-es.md)

# WUITree

Versión: `0.3`

Componente para la implementación de árboles de nodos colapsables. Renderiza el árbol a partir de un arreglo de objetos y anima la apertura y el cierre de ramas mediante transiciones de altura.

## Fuentes

| Tipo | Archivo |
|:----:| ------- |
| JS   | [src/wui-js/main/tree/wui-tree-0.3.js](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/tree/wui-tree-0.3.js) |
| CSS  | [src/wui-js/main/tree/wui-tree-0.3.css](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/tree/wui-tree-0.3.css) |
| CSS  | [src/wui-js/main/tree/wui-tree-0.3.root.css](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/tree/wui-tree-0.3.root.css) |

## Constructor

| Tipo    | Descripción |
| ------- | ----------- |
| WUITree | `WUITree([properties])`<br><br>Parámetros:<br>**• properties:** `object` *opcional* |

## Propiedades

| Propiedad | Tipo       | Valor predeterminado | Descripción |
| --------- | ---------- | -------------------- | ----------- |
| selector  | `string`   | `".wui-tree"`        | (get/set)<br><br>Selector CSS que define el elemento HTML contenedor donde se renderiza el árbol. |
| nodes     | `array`    | `[]`                 | (get/set)<br><br>Arreglo de nodos del árbol. Ver [Opciones de nodo](#node-options). |
| target    | `string`   | `null`               | (get/set)<br><br>Identificador del nodo cuya rama se abre al llamar a `print()`. |
| onClick   | `function` | `null`               | (get/set)<br><br>Función que se ejecuta al hacer clic en un nodo que no define su propia función `onClick`. Recibe como parámetros el identificador del nodo, si es hoja (`boolean`) y si quedó abierto (`boolean`). |

## Métodos

| Método      | Tipo retorno | Descripción |
| ----------- | ------------ | ----------- |
| init        | `void`       | `init()`<br><br>Inicializa el objeto. Llama a `print()` si `nodes` no está vacío. |
| print       | `void`       | `print()`<br><br>Renderiza el árbol dentro del contenedor, asigna los eventos de clic y abre la rama del nodo `target` si está definido. |
| expandAll   | `void`       | `expandAll()`<br><br>Abre todas las ramas de inmediato, sin transición. |
| collapseAll | `void`       | `collapseAll()`<br><br>Cierra todas las ramas de inmediato, sin transición. |

<a name="node-options"></a>

## Opciones de nodo

| Opción    | Tipo       | Descripción |
| --------- | ---------- | ----------- |
| id        | `string`   | Identificador del nodo. |
| text      | `string`   | Texto del nodo. |
| nodes     | `array`    | Nodos hijos. Un nodo con hijos es una rama; sin hijos, una hoja. |
| iconClass | `string`   | Clase CSS del ícono del nodo. |
| iconImage | `string`   | URL de la imagen del ícono del nodo. |
| iconType  | `string`   | Ícono incorporado.<br><br>Valores:<br>• `"folder"`<br>• `"file"`<br><br>Se aplica la primera opción de ícono definida en el orden `iconClass`, `iconImage`, `iconType`. |
| opened    | `boolean`  | Define si la rama se muestra abierta al renderizar. |
| enabled   | `boolean`  | En `false` el nodo se muestra con la clase `disabled` e ignora los clics. |
| onClick   | `function` | Función propia del nodo, que reemplaza a la función `onClick` del objeto. |

## Variables CSS

| Variable                             | Descripción |
| ------------------------------------ | ----------- |
| `--wui-tree-node-borderradius`       | Radio de borde del nodo. |
| `--wui-tree-node-borderwidth`        | Grosor del borde del nodo. |
| `--wui-tree-node-bordercolor-out`    | Color del borde del nodo en estado normal. |
| `--wui-tree-node-bordercolor-over`   | Color del borde del nodo en estado hover/focus. |
| `--wui-tree-node-bgcolor-out`        | Color de fondo del nodo en estado normal. |
| `--wui-tree-node-bgcolor-over`       | Color de fondo del nodo en estado hover/focus. |
| `--wui-tree-node-horizontalpadding`  | Margen interior horizontal del nodo. |
| `--wui-tree-node-verticalpadding`    | Margen interior vertical del nodo. |
| `--wui-tree-node-iconsize`           | Tamaño del ícono del nodo. |
| `--wui-tree-node-iconcolor-out`      | Color del ícono del nodo en estado normal. |
| `--wui-tree-node-iconcolor-over`     | Color del ícono del nodo en estado hover/focus. |
| `--wui-tree-node-iconcolor-disabled` | Color del ícono del nodo en estado deshabilitado. |
| `--wui-tree-node-textcolor-out`      | Color del texto del nodo en estado normal. |
| `--wui-tree-node-textcolor-over`     | Color del texto del nodo en estado hover/focus. |
| `--wui-tree-node-textcolor-disabled` | Color del texto del nodo en estado deshabilitado. |
| `--wui-tree-node-textsize`           | Tamaño del texto del nodo. |

## Implementación

Código CSS:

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

Cabecera HTML:

```html
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/tree/wui-tree-0.3.root.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/tree/wui-tree-0.3.css">
<script type="text/javascript" src="/libraries/wui-js/main/tree/wui-tree-0.3.js"></script>
```

Código HTML:

```html
<nav>
	<div class="wui-tree my-tree"></div>
	<div class="output"></div>
</nav>
```

Código JS:

```js
const init = () => {
	const output = document.body.querySelector(".output");
	const tree = new WUITree({
		selector: ".wui-tree.my-tree",
		nodes: [
			{ id: "docs", text: "Documentos", iconType: "folder", opened: true, nodes: [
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
			output.textContent = `Clic - nodo: ${id}, hoja: ${isLeaf}, abierto: ${isOpen}`;
		}
	});
	tree.init();
}

window.addEventListener("DOMContentLoaded", init);
```

> [!IMPORTANT]
> Si el selector no coincide con ningún elemento, `print()` no renderiza el árbol.

> [!TIP]
> Puede revisar este ejemplo funcional en el enlace: [http://docs.wuijs.dev/pages/docs/home/?id=wuijs-demos-main-tree-basic&lang=es](http://docs.wuijs.dev/pages/docs/home/?id=wuijs-demos-main-tree-basic&lang=es).
