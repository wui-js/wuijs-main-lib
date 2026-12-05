[English](wui-button-en.md) | [Español](wui-button-es.md)

[wuijs-main-lib](../../README-es.md)

# WUIButton

Versión: `0.18`

Componente para la implementación de botones basada en el elemento HTML `<button>`.

## Fuentes

| Tipo | Archivo |
|:----:| ------- |
| JS   | [src/wui-js/main/button/wui-button-0.18.js](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/button/wui-button-0.18.js) |
| CSS  | [src/wui-js/main/button/wui-button-0.18.css](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/button/wui-button-0.18.css) |
| CSS  | [src/wui-js/main/button/wui-button-0.18.root.css](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/button/wui-button-0.18.root.css) |

## Constructor

| Tipo      | Descripción |
| --------- | ----------- |
| WUIButton | `WUIButton([properties])`<br><br>Parámetros:<br>**• properties:** `object` *opcional* |

## Propiedades

| Propiedad    | Tipo       | Valor predeterminado | Descripción |
| ------------ | ---------- | -------------------- | ----------- |
| selector     | `string`   | `".wui-button"`      | (get/set)<br><br>Selector CSS que define el elemento HTML de tipo `HTMLButtonElement` que serán convertido en el objeto. En caso de existir más de un elemento coincidente con el selector se incluirá únicamente la primera coincidencia. |
| iconClass    | `string`   | `null`               | (get/set)<br><br>Clase CSS aplicada a un elemento `<div>` renderizado antes del `<span>` dentro del botón. Cuando no es `null`, se agrega `<div class="{iconClass}">` al final del contenido existente del botón. Tiene precedencia sobre `iconImage`. |
| iconImage    | `string`   | `null`               | (get/set)<br><br>URL de una imagen renderizada como `<img src="{iconImage}">` antes del `<span>` dentro del botón. Se usa solo cuando `iconClass` es `null`. |
| text         | `string`   | `""`                 | (get/set)<br><br>Texto o contenido HTML del elemento. Se escribe dentro del `<span>` cuando `textClass` no es `null`, o directamente en el botón en caso contrario. Si el elemento HTML ya contiene texto, este prevalece sobre la propiedad; si está vacío, se usa `text`. |
| textClass    | `string`   | `null`               | (get/set)<br><br>Clase CSS aplicada al elemento `<span>` renderizado dentro del botón. Cuando no es `null`, se renderiza `<span class="{textClass}">` en lugar del texto plano. |
| textData     | `object`   | `null`               | (get/set)<br><br>Objeto plano cuyas entradas se agregan como atributos `data-*` al elemento `<span>`. No admite arreglos. Requiere que `textClass` esté definido. Ejemplo: `{ id: "42", lang: "es" }` genera `data-id="42" data-lang="es"`. |
| submit       | `boolean`  | `false`              | (get/set)<br><br>Cuando es `true`, agrega la clase CSS `submit` al elemento `<button>`, aplicando los estilos de botón de envío. |
| danger       | `boolean`  | `false`              | (get/set)<br><br>Cuando es `true`, agrega la clase CSS `danger` al elemento `<button>`, aplicando los estilos de botón de peligro. |
| warning      | `boolean`  | `false`              | (get/set)<br><br>Obsoleta: alias de `danger`, se mantiene por compatibilidad. |
| outlined     | `boolean`  | `false`              | (get/set)<br><br>Cuando es `true`, agrega la clase CSS `outlined` al elemento `<button>`, aplicando el estilo de contorno: fondo transparente, y borde, texto e ícono con el color de acento de la variante (`--wui-button-{default,submit,danger}-bordercolor-selected`). Seleccionado, el botón se rellena; deshabilitado, conserva los colores de deshabilitado sobre fondo transparente. |
| flat         | `boolean`  | `false`              | (get/set)<br><br>Cuando es `true`, agrega la clase CSS `flat` al elemento `<button>`, aplicando los estilos de botón plano. |
| join         | `boolean`  | `false`              | (get/set)<br><br>Cuando es `true`, agrega la clase CSS `join` al elemento `<button>` y lo une a los botones `join` visibles contiguos del mismo contenedor, formando un grupo: se elimina la separación entre ellos, el radio y el borde de los lados compartidos, y un separador (`::after`) divide cada par. El primero y el último del grupo conservan su borde y radio exteriores. Los botones con la clase `hidden` quedan fuera del grupo. El contenedor debe tener solo los botones del grupo: el grupo no salta de línea y, en móvil, los botones se encogen para caber. Puede cambiarse después de `init()`. |
| selectable   | `boolean`  | `false`              | (get/set)<br><br>Define si el botón es seleccionable. |
| locked       | `boolean`  | `false`              | (get/set)<br><br>Define si el botón está bloqueado. |
| enabled      | `boolean`  | `true`               | (get/set)<br><br>Define si el botón está habilitado. |
| onClick      | `function` | `null`               | (get/set)<br><br>Función que se ejecuta cuando el botón es presionado. La función recibe por parámetro:<br><br>**• selected:** `boolean`, estado de selección del botón. Si la propiedad `selectable` es `false`, el parámetro será `null`. |
| onDblClick   | `function` | `null`               | (get/set)<br><br>Función que se ejecuta cuando el botón es presionado dos veces. La función recibe por parámetro:<br><br>**• selected:** `boolean`, estado de selección del botón. Si la propiedad `selectable` es `false`, el parámetro será `null`. |

## Métodos

| Método       | Tipo retorno  | Descripción |
| ------------ | ------------- | ----------- |
| getElement   | `HTMLElement` | `getElement()`<br><br>Retorna el elemento HTML contenedor del objeto. |
| getIcon      | `HTMLElement` | `getIcon()`<br><br>Retorna el elemento HTML contenedor del ícono. Este puede ser un elemento `<div>` o un `<img>` según la propiedad utilizada para su implementación, `iconClass` o `iconImage` respectivamente. |
| getText      | `HTMLElement` | `getText()`<br><br>Retorna el elemento HTML contenedor del texto. Este pude ser un elemento `<span>` o el mismo elemento `<button>` según las propiedades utilizadas para su implementación. |
| init         | `void`        | `init()`<br><br>Inicializa el objeto. |
| focus        | `void`        | `focus()`<br><br>Da foco al botón. |
| blur         | `void`        | `blur()`<br><br>Saca el foco al botón. |
| select       | `void`        | `select()`<br><br>Selecciona el botón. Actúa solo si `selectable` y `enabled` son `true`. |
| unselect     | `void`        | `unselect()`<br><br>Deselecciona el botón. Actúa solo si `selectable` y `enabled` son `true`. |
| isSelected   | `boolean`     | `isSelected()`<br><br>Retorna si el botón está seleccionado. Retorna `false` si `selectable` o `enabled` es `false`. |
| destroy      | `void`        | `destroy()`<br><br>Destructor. |

## Variables CSS

| Variable                                    | Descripción |
| ------------------------------------------- | ----------- |
| `--wui-button-default-shadow`               | Sombra (`box-shadow`) del botón. |
| `--wui-button-default-minwidth`             | Ancho mínimo del botón por defecto. |
| `--wui-button-default-height`               | Altura del botón por defecto. |
| `--wui-button-default-borderwidth`          | Ancho del borde del botón por defecto. |
| `--wui-button-default-borderradius`         | Radio de las esquinas del botón (`9999px` dibuja una cápsula a cualquier altura). |
| `--wui-button-default-bordercolor-out`      | Color del borde del botón por defecto en estado normal. |
| `--wui-button-default-bordercolor-over`     | Color del borde del botón por defecto en estado hover. |
| `--wui-button-default-bordercolor-selected` | Color del borde del botón por defecto en estado seleccionado. |
| `--wui-button-default-bordercolor-disabled` | Color del borde del botón por defecto en estado deshabilitado. |
| `--wui-button-default-bgcolor-out`          | Color de fondo del botón por defecto en estado normal. |
| `--wui-button-default-bgcolor-over`         | Color de fondo del botón por defecto en estado hover. |
| `--wui-button-default-bgcolor-selected`     | Color de fondo del botón por defecto en estado seleccionado. |
| `--wui-button-default-bgcolor-disabled`     | Color de fondo del botón por defecto en estado deshabilitado. |
| `--wui-button-default-horizontalpadding`         | Padding horizontal máximo del botón por defecto. El valor aplicado se calcula con `clamp(min(7px, máximo), 2.5vw, máximo)`: es el 2.5% del ancho de la pantalla, se reduce en pantallas angostas hasta un mínimo de `7px` (o hasta el máximo si este es menor a `7px`) y no supera el máximo. Con el valor por defecto (`20px`), el padding es de `7px` hasta 280px de ancho y llega a `20px` desde 800px. |
| `--wui-button-default-verticalpadding`          | Padding vertical del botón por defecto. |
| `--wui-button-default-textcolor-out`        | Color del texto del botón por defecto en estado normal. |
| `--wui-button-default-textcolor-over`       | Color del texto del botón por defecto en estado hover. |
| `--wui-button-default-textcolor-selected`   | Color del texto del botón por defecto en estado seleccionado. |
| `--wui-button-default-textcolor-disabled`   | Color del texto del botón por defecto en estado deshabilitado. |
| `--wui-button-default-textsize`             | Tamaño del texto del botón por defecto. |
| `--wui-button-submit-minwidth`              | Ancho mínimo del botón de envío. |
| `--wui-button-submit-height`                | Altura del botón de envío. |
| `--wui-button-submit-bordercolor-out`       | Color del borde del botón de envío en estado normal. |
| `--wui-button-submit-bordercolor-over`      | Color del borde del botón de envío en estado hover. |
| `--wui-button-submit-bordercolor-selected`  | Color del borde del botón de envío en estado seleccionado. |
| `--wui-button-submit-bordercolor-disabled`  | Color del borde del botón de envío en estado deshabilitado. |
| `--wui-button-submit-bgcolor-out`           | Color de fondo del botón de envío en estado normal. |
| `--wui-button-submit-bgcolor-over`          | Color de fondo del botón de envío en estado hover. |
| `--wui-button-submit-bgcolor-selected`      | Color de fondo del botón de envío en estado seleccionado. |
| `--wui-button-submit-bgcolor-disabled`      | Color de fondo del botón de envío en estado deshabilitado. |
| `--wui-button-submit-textcolor-out`         | Color del texto del botón de envío en estado normal. |
| `--wui-button-submit-textcolor-over`        | Color del texto del botón de envío en estado hover. |
| `--wui-button-submit-textcolor-selected`    | Color del texto del botón de envío en estado seleccionado. |
| `--wui-button-submit-textcolor-disabled`    | Color del texto del botón de envío en estado deshabilitado. |
| `--wui-button-submit-textsize`              | Tamaño del texto del botón de envío. |
| `--wui-button-danger-bordercolor-out`       | Color del borde del botón de peligro en estado normal. |
| `--wui-button-danger-bordercolor-over`      | Color del borde del botón de peligro en estado hover. |
| `--wui-button-danger-bordercolor-selected`  | Color del borde del botón de peligro en estado seleccionado. |
| `--wui-button-danger-bordercolor-disabled`  | Color del borde del botón de peligro en estado deshabilitado. |
| `--wui-button-danger-bgcolor-out`           | Color de fondo del botón de peligro en estado normal. |
| `--wui-button-danger-bgcolor-over`          | Color de fondo del botón de peligro en estado hover. |
| `--wui-button-danger-bgcolor-selected`      | Color de fondo del botón de peligro en estado seleccionado. |
| `--wui-button-danger-bgcolor-disabled`      | Color de fondo del botón de peligro en estado deshabilitado. |
| `--wui-button-danger-textcolor-out`         | Color del texto del botón de peligro en estado normal. |
| `--wui-button-danger-textcolor-over`        | Color del texto del botón de peligro en estado hover. |
| `--wui-button-danger-textcolor-selected`    | Color del texto del botón de peligro en estado seleccionado. |
| `--wui-button-danger-textcolor-disabled`    | Color del texto del botón de peligro en estado deshabilitado. |
| `--wui-button-join-bordercolor-out` | Color del borde de los botones unidos sin estilo `submit` ni `danger`, en estado normal. |
| `--wui-button-join-bordercolor-disabled` | Color del borde de los botones unidos deshabilitados. |
| `--wui-button-join-bordercolor-submit-out` | Color del borde de los botones `submit` unidos, en estado normal. |
| `--wui-button-join-bordercolor-danger-out` | Color del borde de los botones `danger` unidos, en estado normal. |
| `--wui-button-join-bordercolor-danger-over` | Color del borde de los botones `danger` unidos, en estado hover/focus. |
| `--wui-button-join-bgcolor-out` | Color de fondo de los botones unidos sin estilo `submit` ni `danger` (y de los `submit`/`danger` con `outlined`), en estado normal. |
| `--wui-button-join-bgcolor-over` | Color de fondo de los botones unidos sin estilo `submit` ni `danger`, en estado hover/focus. |
| `--wui-button-join-bgcolor-selected` | Color de fondo de los botones unidos sin estilo `submit` ni `danger`, en estado seleccionado. |
| `--wui-button-join-bgcolor-disabled` | Color de fondo de los botones unidos sin estilo `submit` ni `danger`, en estado deshabilitado. |
| `--wui-button-join-separatorcolor-out` | Color del separador entre botones unidos. |
| `--wui-button-join-separatorcolor-over` | Color del separador junto a un botón unido en estado hover/focus; el separador ocupa todo el alto. |
| `--wui-button-join-separatorcolor-selected` | Color de los separadores de un botón unido seleccionado (a ambos lados); el separador ocupa todo el alto. |
| `--wui-button-join-separatorcolor-disabled` | Color del separador a la derecha de un botón unido deshabilitado. |
| `--wui-button-join-separator-verticalmargin` | Margen superior e inferior del separador entre botones unidos. |
| `--wui-button-icon-float-horizontalpadding`           | Padding de los iconos flotantes del botón. |
| `--wui-button-mobile-default-minwidth`      | Ancho mínimo del botón por defecto en modo móvil (ancho de pantalla menor a 768px). |
| `--wui-button-mobile-default-height`        | Altura del botón por defecto en modo móvil (ancho de pantalla menor a 768px). |
| `--wui-button-mobile-default-textsize`      | Tamaño del texto del botón por defecto en modo móvil. |
| `--wui-button-mobile-submit-minwidth`       | Ancho mínimo del botón de envío en modo móvil (ancho de pantalla menor a 768px). |
| `--wui-button-mobile-submit-height`         | Altura del botón de envío en modo móvil (ancho de pantalla menor a 768px). |
| `--wui-button-mobile-submit-textsize`       | Tamaño del texto del botón de envío en modo móvil. |
| `--wui-button-mobile-icon-float-horizontalpadding`    | Padding de los iconos flotantes del botón en modo móvil (ancho de pantalla menor a 768px). |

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

Cabecera HTML:

```html
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/icon/wui-icon-0.16.root.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/icon/wui-icon-0.16.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/button/wui-button-0.18.root.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/button/wui-button-0.18.css">
<script type="text/javascript" src="/libraries/wui-js/main/button/wui-button-0.18.js"></script>
```

Código HTML:

```html
<nav>
	<button class="wui-button my-button button1"></button>
	<button class="wui-button my-button button2"></button>
	<div class="output"></div>
</nav>
```

Código JS:

```js
const init = () => {
	const output = document.body.querySelector(".output");
	const button1 = new WUIButton({
		selector: ".wui-button.button1",
		//iconClass: null,
		//iconImage: null,
		//text: "botón 1",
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
			output.textContent = "Clic button 1";
		},
		onDblClick: (selected) => {
			output.textContent = "Double-Clic button 1";
		}
	});
	const button2 = new WUIButton({
		selector: ".wui-button.button2",
		//iconClass: "wui-icon float-left mappointer-fill",
		//text: "botón 2",
		//submit: true,
		onClick: () => {
			output.textContent = "Clic button 2";
		},
		onDblClick: () => {
			output.textContent = "Double-Clic button 2";
		}
	});
	button1.init();
	button2.init();
}

window.addEventListener("DOMContentLoaded", init);
```

> [!IMPORTANT]
> Si el selector define un elemento que no es de tipo `HTMLButtonElement`, el objeto no se inicializará.

> [!TIP]
> Puede revisar este ejemplo funcional en el enlace: [http://docs.wuijs.dev/pages/docs/home/?id=wuijs-demos-main-button-basic&lang=es](http://docs.wuijs.dev/pages/docs/home/?id=wuijs-demos-main-button-basic&lang=es).
