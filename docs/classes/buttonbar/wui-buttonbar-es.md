[English](wui-buttonbar-en.md) | [Español](wui-buttonbar-es.md)

[wuijs-main-lib](../../README-es.md)

# WUIButtonbar

Versión: `0.1`

Componente para la implementación de barras de botones unidos o separados, con selección simple o múltiple,
basada en el elemento HTML `<button>`.

## Fuentes

| Tipo | Archivo |
|:----:| ------- |
| JS   | [src/wui-js/main/buttonbar/wui-buttonbar-0.1.js](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/buttonbar/wui-buttonbar-0.1.js) |
| CSS  | [src/wui-js/main/buttonbar/wui-buttonbar-0.1.css](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/buttonbar/wui-buttonbar-0.1.css) |
| CSS  | [src/wui-js/main/buttonbar/wui-buttonbar-0.1.root.css](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/buttonbar/wui-buttonbar-0.1.root.css) |

## Constructor

| Tipo         | Descripción |
| ------------ | ----------- |
| WUIButtonbar | `WUIButtonbar([properties])`<br><br>Parámetros:<br>**• properties:** `object` *opcional* |

## Propiedades

| Propiedad | Tipo       | Valor predeterminado | Descripción |
| --------- | ---------- | -------------------- | ----------- |
| selector  | `string`   | `".wui-buttonbar"`   | (get/set)<br><br>Selector CSS que define el elemento HTML contenedor de la barra. En caso de existir más de un elemento coincidente con el selector se incluirá únicamente la primera coincidencia. |
| buttons   | `array`    | `[]`                 | (get/set)<br><br>Lista de botones de la barra, según la definición de **Opciones de Botón**. Cada botón se construye como un elemento `<button>` al llamar a `init()`. |
| flat      | `boolean`  | `false`              | (get/set)<br><br>Cuando es `true`, agrega la clase CSS `flat` a la barra y elimina la sombra de la barra y de los botones. Puede cambiarse después de `init()`. |
| join      | `boolean`  | `true`               | (get/set)<br><br>Cuando es `true`, agrega la clase CSS `join` a la barra: los botones se dibujan juntos dentro del borde, el fondo y la sombra de la barra, con un separador entre cada par. Cuando es `false`, los botones se separan por `--wui-buttonbar-button-margin` y cada uno toma el borde, el radio, el fondo y la sombra de la barra. Puede cambiarse después de `init()`. |
| radio     | `boolean`  | `true`               | (get/set)<br><br>Define si la selección de los botones es excluyente (modo radio). Cuando es `true`, seleccionar un botón deselecciona los demás, y un clic sobre el botón seleccionado lo mantiene seleccionado. Cuando es `false`, cada botón se selecciona de forma independiente y cada clic alterna su selección. |
| onClick   | `function` | `null`               | (get/set)<br><br>Función que se ejecuta cuando se presiona un botón que no define su propia opción `onClick`. La función recibe por parámetros:<br><br>**• index:** `number`, posición del botón en `buttons`.<br>**• selected:** `boolean`, estado de selección del botón. Si el botón no es seleccionable, el parámetro será `null`.<br>**• options:** `object`, opciones del botón. |
| onDblClick | `function` | `null`               | (get/set)<br><br>Función que se ejecuta cuando se hace doble clic sobre un botón que no define su propia opción `onDblClick`. Recibe los mismos parámetros de `onClick`. El doble clic ejecuta antes los dos clics que lo componen. |

## Opciones de Botón

| Propiedad  | Tipo       | Valor predeterminado | Descripción |
| ---------- | ---------- | -------------------- | ----------- |
| iconClass  | `string`   | `undefined`          | Clase CSS del elemento `<div>` del ícono, renderizado antes del `<span>`. Puede usarse con la librería [WUIIcon](../icon/wui-icon-es.md) mediante el estilo `wui-icon` y el estilo del ícono. Tiene precedencia sobre `iconImage`. |
| iconImage  | `string`   | `undefined`          | URL de la imagen del ícono, renderizada como `<img>` antes del `<span>`. Se usa solo cuando `iconClass` no está definido. |
| text       | `string`   | `""`                 | Texto o contenido HTML del elemento `<span>` del botón. |
| textClass  | `string`   | `undefined`          | Clase CSS del elemento `<span>` del botón. |
| textData   | `object`   | `undefined`          | Pares clave-valor agregados como atributos `data-*` al elemento `<span>`. Ejemplo: `{ key: "core.buttons.save" }` genera `data-key="core.buttons.save"`. |
| selectable | `boolean`  | `false`              | Define si el botón es seleccionable. Agrega la clase CSS `selectable` al botón; el botón seleccionado lleva además la clase `selected`. |
| selected   | `boolean`  | `false`              | Define si el botón comienza seleccionado. Requiere `selectable: true`; con `radio: true` solo se considera el primero. |
| enabled    | `boolean`  | `true`               | Define si el botón está habilitado. Un botón deshabilitado lleva el atributo `disabled`. |
| hidden     | `boolean`  | `false`              | Define si el botón está oculto. Un botón oculto se retira del contenedor y conserva su estado de selección y habilitación. |
| onClick    | `function` | `undefined`          | Función que se ejecuta cuando el botón es presionado, con los mismos parámetros de la propiedad `onClick`. Si se define, tiene precedencia sobre la propiedad `onClick`. |
| onDblClick | `function` | `undefined`          | Función que se ejecuta cuando se hace doble clic sobre el botón, con los mismos parámetros de la propiedad `onClick`. Si se define, tiene precedencia sobre la propiedad `onDblClick`. |

## Métodos

| Método       | Tipo retorno  | Descripción |
| ------------ | ------------- | ----------- |
| getElement   | `HTMLElement` | `getElement()`<br><br>Retorna el elemento HTML contenedor de la barra. |
| getButton    | `HTMLElement` | `getButton(index)`<br><br>Parámetros:<br>**• index:** `number`<br><br>Retorna el elemento `<button>` en la posición `index`, o `null` si no existe. |
| getSelected  | `array`       | `getSelected()`<br><br>Retorna las posiciones de los botones seleccionados. |
| init         | `void`        | `init()`<br><br>Inicializa el objeto: vacía el contenedor y construye los botones de `buttons`. |
| selectButton | `void`        | `selectButton(index[, selected[, runCallback]])`<br><br>Parámetros:<br>**• index:** `number`<br>**• selected:** `boolean` *opcional*, valor por defecto: `true`<br>**• runCallback:** `boolean` *opcional*, valor por defecto: `true`<br><br>Selecciona o deselecciona el botón en la posición `index`, si es seleccionable y está habilitado. Con `radio: true`, seleccionar un botón deselecciona los demás. Si `runCallback` es `true`, ejecuta la función `onClick` que corresponda al botón. |
| enableButton | `void`        | `enableButton(index[, enabled])`<br><br>Parámetros:<br>**• index:** `number`<br>**• enabled:** `boolean` *opcional*, valor por defecto: `true`<br><br>Habilita o deshabilita el botón en la posición `index`. |
| hiddenButton | `void`        | `hiddenButton(index[, hidden])`<br><br>Parámetros:<br>**• index:** `number`<br>**• hidden:** `boolean` *opcional*, valor por defecto: `true`<br><br>Oculta o muestra el botón en la posición `index`. Al ocultarlo se retira del contenedor; al mostrarlo vuelve a su posición en `buttons`, de modo que los separadores y la unión de la barra se calculan sólo sobre los botones visibles. |
| destroy      | `void`        | `destroy()`<br><br>Destructor. |

## Variables CSS

| Variable                                          | Descripción |
| ------------------------------------------------- | ----------- |
| `--wui-buttonbar-shadow`                          | Sombra (`box-shadow`) de la barra con `join: true`, o de cada botón con `join: false`. |
| `--wui-buttonbar-borderradius`                    | Radio de las esquinas de la barra con `join: true`, o de cada botón con `join: false` (`9999px` dibuja una cápsula a cualquier altura). |
| `--wui-buttonbar-bordercolor`                     | Color del borde de la barra con `join: true`, o de cada botón con `join: false`. |
| `--wui-buttonbar-borderwidth`                     | Ancho del borde de la barra con `join: true`, o de cada botón con `join: false`. |
| `--wui-buttonbar-bgcolor`                         | Color de fondo de la barra con `join: true`, o de cada botón con `join: false`, bajo el color de estado del botón. |
| `--wui-buttonbar-padding`                         | Espacio entre el borde de la barra y los botones con `join: true`. |
| `--wui-buttonbar-button-margin`                   | Separación entre botones con `join: false`. |
| `--wui-buttonbar-button-minwidth`                 | Ancho mínimo de los botones. |
| `--wui-buttonbar-button-height`                   | Altura de los botones. |
| `--wui-buttonbar-button-borderradius`             | Radio de las esquinas de los botones con `join: true`; da forma al botón seleccionado. |
| `--wui-buttonbar-button-horizontalpadding`        | Padding horizontal de los botones. |
| `--wui-buttonbar-button-shadow-selected`          | Sombra del botón seleccionado con `join: true` y `flat: false`. |
| `--wui-buttonbar-button-bgcolor-out`              | Color de fondo de los botones en estado normal. |
| `--wui-buttonbar-button-bgcolor-over`             | Color de fondo de los botones en estado hover. |
| `--wui-buttonbar-button-bgcolor-selected`         | Color de fondo de los botones en estado seleccionado. |
| `--wui-buttonbar-button-bgcolor-disabled`         | Color de fondo de los botones en estado deshabilitado. |
| `--wui-buttonbar-button-iconsize`                 | Tamaño del ícono de los botones. El ícono `<div>` toma como color de fondo el color del texto, para los íconos definidos con máscara (`mask`). |
| `--wui-buttonbar-button-textcolor-out`            | Color del texto de los botones en estado normal. |
| `--wui-buttonbar-button-textcolor-over`           | Color del texto de los botones en estado hover. |
| `--wui-buttonbar-button-textcolor-selected`       | Color del texto de los botones en estado seleccionado. |
| `--wui-buttonbar-button-textcolor-disabled`       | Color del texto de los botones en estado deshabilitado. |
| `--wui-buttonbar-button-textsize`                 | Tamaño del texto de los botones. |
| `--wui-buttonbar-button-separatorcolor-out`       | Color del separador entre botones con `join: true`. |
| `--wui-buttonbar-button-separatorcolor-selected`  | Color de los separadores a ambos lados de un botón seleccionado o en estado hover/focus. |
| `--wui-buttonbar-button-separatorcolor-disabled`  | Color del separador a la derecha de un botón deshabilitado. |
| `--wui-buttonbar-button-separator-verticalmargin` | Margen superior e inferior del separador entre botones. |
| `--wui-buttonbar-mobile-button-minwidth`          | Ancho mínimo de los botones en modo móvil (ancho de pantalla menor a 768px). |
| `--wui-buttonbar-mobile-button-height`            | Altura de los botones en modo móvil (ancho de pantalla menor a 768px). |
| `--wui-buttonbar-mobile-button-textsize`          | Tamaño del texto de los botones en modo móvil. |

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
	margin: 20px;
	flex-direction: column;
	align-items: flex-start;
	gap: 20px;
}

.output {
	font-family: monospace;
}
```

Cabecera HTML:

```html
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/icon/wui-icon-0.16.root.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/icon/wui-icon-0.16.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/buttonbar/wui-buttonbar-0.1.root.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/buttonbar/wui-buttonbar-0.1.css">
<script type="text/javascript" src="/libraries/wui-js/main/buttonbar/wui-buttonbar-0.1.js"></script>
```

Código HTML:

```html
<nav>
	<div class="wui-buttonbar my-buttonbar buttonbar1"></div>
	<div class="wui-buttonbar my-buttonbar buttonbar2"></div>
	<div class="output"></div>
</nav>
```

Código JS:

```js
const init = () => {
	const output = document.body.querySelector(".output");
	const buttonbar1 = new WUIButtonbar({
		selector: ".wui-buttonbar.buttonbar1",
		buttons: [
			{ text: "Día", selectable: true, selected: true },
			{ text: "Semana", selectable: true },
			{ text: "Mes", selectable: true },
			{ text: "Año", selectable: true, enabled: false }
		],
		//flat: false,
		//join: true,
		//radio: true,
		onClick: (index, selected, options) => {
			output.textContent = `Clic ${options.text}: ${selected}`;
		}
	});
	const buttonbar2 = new WUIButtonbar({
		selector: ".wui-buttonbar.buttonbar2",
		buttons: [
			{ iconClass: "wui-icon list-line", selectable: true },
			{ iconClass: "wui-icon calendar-week-line", selectable: true },
			{ iconClass: "wui-icon map-line", text: "Mapa", onClick: () => {
				output.textContent = "Clic Mapa";
			} }
		],
		flat: true,
		join: false,
		radio: false,
		onClick: (index, selected) => {
			output.textContent = `Clic ${index}: ${selected}`;
		}
	});
	buttonbar1.init();
	buttonbar2.init();
}

window.addEventListener("DOMContentLoaded", init);
```

> [!TIP]
> Puede revisar este ejemplo funcional en el enlace: [http://docs.wuijs.dev/pages/docs/home/?id=wuijs-demos-main-buttonbar-basic&lang=es](http://docs.wuijs.dev/pages/docs/home/?id=wuijs-demos-main-buttonbar-basic&lang=es).
