[English](wui-menubar-en.md) | [Español](wui-menubar-es.md)

[wuijs-main-lib](../../README-es.md)

# WUIMenubar

Versión: `0.12`

Componente para la implementación de barras de menú.

## Fuentes

| Tipo | Archivo |
|:----:| ------- |
| JS   | [src/wui-js/main/menubar/wui-menubar-0.12.js](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/menubar/wui-menubar-0.12.js) |
| CSS  | [src/wui-js/main/menubar/wui-menubar-0.12.css](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/menubar/wui-menubar-0.12.css) |
| CSS  | [src/wui-js/main/menubar/wui-menubar-0.12.root.css](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/menubar/wui-menubar-0.12.root.css) |

## Constructor

| Tipo       | Descripción |
| ---------- | ----------- |
| WUIMenubar | `WUIMenubar([properties])`<br><br>Parámetros:<br>**• properties:** `object` *opcional* |

## Propiedades

| Propiedad           | Tipo       | Valor predeterminado | Descripción |
| ------------------- | ---------- | -------------------- | ----------- |
| selector            | `string`   | `".wui-menubar"`     | (get/set)<br><br>Selector CSS que define el elemento HTML que serán convertido en el objeto. En caso de existir más de un elemento coincidente con el selector se incluirá únicamente la primera coincidencia. |
| centered            | `boolean`  | `true`               | (get/set)<br><br>Define si los botones de posición `"center"` se muestran centrados verticalmente. Sólo aplica a la barra; la lista del submenú siempre se alinea arriba. |
| compacted           | `boolean`  | `false`              | (get/set)<br><br>Define si el menú se muestra en formato compacto. |
| barMode             | `string`   | `"collapsed"`        | (get/set)<br><br>Define el modo de la barra principal: `"collapsed"` la muestra contraída (`60px`), con íconos y tooltips; `"expanded"` la muestra expandida (`200px`), con el texto siempre visible; `"autoexpand"` la muestra contraída en reposo y expandida mientras el puntero o el foco están sobre el menú. No tiene efecto en modo móvil (cuando el ancho de la pantalla es inferior a `768px`). Se aplica en `init()`; el elemento recibe la clase `expanded` o `autoexpand`. |
| submenuMode         | `string`   | `"panel"`            | (get/set)<br><br>Define dónde se despliegan las opciones anidadas: `"panel"` las despliega en el submenú; `"inner"` las despliega en la barra, bajo su botón, como grupos colapsables, en modo escritorio (ancho de pantalla mayor o igual a `768px`); `"quickpanel"` y `"smallpanel"` muestran en modo escritorio un panel compacto, sin cabecera ni botón de cierre, sobre la barra junto a su borde y alineado verticalmente con el botón que lo abre sin salir de la barra, con alto según su contenido (opciones y separadores) más márgenes y ancho de la opción más ancha más márgenes, con tope en el ancho del panel normal (los textos que lo superan se cortan con puntos suspensivos), que se cierra cuando el puntero (mouse) sale del menú. `"quickpanel"` se abre al pasar el puntero (mouse) sobre un botón de primer nivel con `options`, se cierra al pasar a un botón sin `options` y en la barra muestra el tooltip sólo en los botones sin `options`; `"smallpanel"` se abre con clic, como `"panel"`, y muestra el tooltip sólo mientras el panel está cerrado. En modo móvil `"quickpanel"` y `"smallpanel"` se comportan como `"panel"` y `"inner"` usa siempre el submenú. Se aplica en `init()`; con `"inner"`, `"quickpanel"` o `"smallpanel"` el elemento recibe la clase `inner-submenu`, `quickpanel-submenu` o `smallpanel-submenu`, respectivamente. |
| submenuReselect     | `boolean`  | `false`              | (get/set)<br><br>Define si el submenú de un botón de primer nivel con `options` se abre únicamente al pulsar el botón cuando ya estaba seleccionado; con `true`, la primera pulsación sólo lo selecciona y ejecuta su `onClick`. No aplica con `submenuMode: "quickpanel"` en modo escritorio. |
| autoSeparation      | `boolean`  | `false`              | (get/set)<br><br>Define si se dibuja una línea de separación automática entre las secciones `top`, `center` y `bottom` de la barra de menú. Sólo aplica en modo escritorio; en modo móvil no se muestra. |
| nowrapTooltips      | `boolean`  | `false`              | (get/set)<br><br>Define si los tooltips de los botones mantienen su texto en una sola línea (`white-space: nowrap`) en vez de ajustarse al ancho de su contenido. |
| options             | `array`    | `[]`                 | (get/set)<br><br>Lista de botones de menú, según la definición de **Opciones de Botón**. |
| onClick             | `function` | `null`               | (get/set)<br><br>Función que se ejecuta cuando un botón es presionado. La función recibe por parámetro:<br><br>**• id:** `string`, identificador único de botón.<br>**• enabled:** `boolean`, estado de habilitación del botón.<br>**• option:** `object`, copia de la opción del botón con su estado actual (`selected`, `parentId`), sin sus funciones; modificarla no altera el menú. |
| onSelect            | `function` | `null`               | (get/set)<br><br>Función que se ejecuta cuando un botón con propiedad `selectable` es seleccionado. La función recibe por parámetro:<br><br>**• id:** `string`, identificador único de botón.<br>**• enabled:** `boolean`, estado de habilitación del botón.<br>**• option:** `object`, copia de la opción del botón con su estado actual (`selected`, `parentId`), sin sus funciones; modificarla no altera el menú. |
| onOpen              | `function` | `null`               | (get/set)<br><br>Función que se ejecuta al abrir el submenú. La función recibe por parámetro:<br><br>**• id:** `string`, identificador único del botón padre del submenú. |

## Opciones de Botón

| Propiedad    | Tipo       | Valor predeterminado | Descripción |
| ------------ | ---------- | -------------------- | ----------- |
| id           | `string`   | `undefined`          | Identificador único de botón. |
| iconImage    | `string`   | `undefined`          | URL de la imagen asociada al botón de menú. |
| iconClass    | `string`   | `undefined`          | Estilos CSS que define el ícono del botón de menú. Esta opción puede ser utilizado opcionalmente con la librería [WUIIcon](../icon/wui-icon-es.md) mediante el estilo `wui-icon` conjuntamente a un estilo de ícono específico. |
| label        | `string`   | `""`                 | Texto de la etiqueta asociada al botón de menú. |
| radio    | `boolean`  | `true`               | Define si el botón se comporta como un botón en modo radio. |
| selectable   | `boolean`  | `true`               | Define si el botón es seleccionable. |
| hoverable    | `boolean`  | `true`               | Define si el botón reacciona al evento `hover`. |
| tooltipable  | `boolean`  | `true`               | Define si el botón muestra un tooltip cuando está contraido y el ancho de la pantalla es mayor o igual a `768px`. |
| selected     | `boolean`  | `false`              | Define si el botón se encuentra seleccionado. |
| enabled      | `boolean`  | `true`               | Define si el botón está habilitado. |
| position     | `string`   | `"center"`           | Posición del botón en la barra de menú: `"top"` (parte superior), `"center"` (parte media) o `"bottom"` (parte inferior). En modo móvil (cuando el ancho de la pantalla es inferior a `768px`) los botones se muestran en ese orden, de izquierda a derecha. Sólo aplica a los botones de primer nivel de `options`. |
| mobile       | `boolean`  | `true`               | Define si el botón es visible en modo móvil (cuando el ancho de la pantalla es inferior a `768px`). Sólo aplica a los botones de primer nivel de `options`. |
| separator    | `boolean`  | `false`              | Define si se dibuja una línea de separación antes del botón (clase `separator`, color `--wui-menubar-separation-bordercolor`). Aplica en el submenú, en los grupos de `submenuMode: "inner"` y en la barra en modo escritorio; en la barra en modo móvil no se muestra. |
| options      | `array`    | `[]`                 | Botones del submenú que abre el botón, con esta misma estructura de opciones. El encabezado del submenú muestra siempre una x para cerrarlo; en modo móvil su alto se ajusta al contenido, hasta el margen superior. En el submenú (o en la barra con `submenuMode: "inner"`), los hijos con `options` se muestran como grupos colapsables con un chevron, cerrados por defecto; pulsarlos abre o cierra el grupo, sin seleccionarlos ni ejecutar `onClick`. |
| onClick      | `function` | `null`               | Función que se ejecuta cuando el botón es presionado, con los mismos parámetros que la propiedad `onClick`. Si está definida, esta opción tiene prioridad sobre la propiedad `onClick`. |

## Métodos

| Método           | Tipo retorno  | Descripción |
| ---------------- | ------------- | ----------- |
| getElement       | `HTMLElement` | `getElement()`<br><br>Retorna el elemento HTML contenedor del objeto. |
| getSubmenu       | `HTMLElement` | `getSubmenu()`<br><br>Retorna el elemento HTML del submenú del objeto. |
| getOption        | `object`      | `getOption(id)`<br><br>Parámetros:<br>**• id:** `string`, identificador único de botón.<br><br>Retorna el objeto de opciones del botón de menú según el identificador único pasado por parámetro, o `null` si no existe. |
| init             | `void`        | `init()`<br><br>Inicializa el objeto. |
| addOption        | `void`        | `addOption(option[, parentId])`<br><br>Parámetros:<br>**• option:** `object`, opciones del botón, según la definición de **Opciones de Botón**.<br>**• parentId:** `string` *opcional*, identificador del botón cuyo submenú recibe la opción. Sin él, el botón se agrega a la barra.<br><br>Agrega un botón de menú. |
| removeOption     | `void`        | `removeOption(id)`<br><br>Parámetros:<br>**• id:** `string`, identificador único de botón.<br><br>Retira el botón y su submenú, en la barra o en el submenú donde esté. |
| selectOption     | `void`        | `selectOption(id[, selected[, runCallback]])`<br><br>Parámetros:<br>**• id:** `string`, identificador único de botón.<br>**• selected:** `boolean`, estado de selección del botón. El valor predeterminado `true`.<br>**• runCallback:** `boolean`, ejecuta las funciones `onClick` y `onSelect` del botón. El valor predeterminado `true`.<br><br>Selecciona o deselecciona un botón de menú. |
| enableOption     | `void`        | `enableOption(id[, enabled])`<br><br>Parámetros:<br>**• id:** `string`, identificador único de botón.<br>**• enabled:** `boolean`, estado de habilitación del botón. El valor predeterminado `true`.<br><br>Hablita o deshabilita un botón de menú. |
| setPhoto         | `void`        | `setPhoto(id[, src])`<br><br>Parámetros:<br>**• id:** `string`, identificador único de botón.<br>**• src:** `string`, fuente de la imagen. El valor predeterminado `""`.<br><br>Carga una imagen por encima del ícono de un botón. |
| setBubble        | `void`        | `setBubble(id, number)`<br><br>Parámetros:<br>**• id:** `string`, identificador único de botón.<br>**• number:** `number`, número que aparecerá en la burbuja. El valor `0` oculta la burbuja. |
| close            | `void`        | `close()`<br><br>Cierra el submenú en caso de estar desplegado. |
| destroy          | `void`        | `destroy()`<br><br>Destructor. |

## Compatibilidad v0.11

Las propiedades de la versión `0.11` se mantienen como alias de `options`, incluso en el constructor.
Están obsoletas y pueden eliminarse en una versión futura.

| Nombre `0.11` | Equivalencia actual |
| ------------- | ------------------- |
| topOptions    | Botones de `options` con `position: "top"`. Al asignarlos se define `mobile: false` en los que no lo definen. |
| mainOptions   | Botones de `options` con `position: "center"`. |
| bottomOptions | Botones de `options` con `position: "bottom"`. Al asignarlos se define `mobile: false` en los que no lo definen. |

## Variables CSS

| Variable                                          | Descripción                                                                                                                                                                                                                                           |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--wui-menubar-shadow`                            | Sombra (`box-shadow`) de las barras de menú y submenú.                                                                                                                                                                                                |
| `--wui-menubar-margin`                            | Margen exterior de la barra de menú respecto a los bordes de la ventana. Con `0px` (con unidad; un `0` sin unidad invalida los cálculos que la usan) la barra queda pegada a los bordes, sin redondeo y sin borde en los lados que tocan la pantalla. |
| `--wui-menubar-bar-borderradius`                  | Radio de borde de la barra principal de menú. Con `--wui-menubar-margin` en `0px` el radio de la barra es `0`.                                                                                                                                        |
| `--wui-menubar-bar-bordercolor`                   | Color del borde de la barra principal de menú.                                                                                                                                                                                                        |
| `--wui-menubar-bar-bgcolor-top`                   | Color de fondo superior de la barra principal (usado en gradiente).                                                                                                                                                                                   |
| `--wui-menubar-bar-bgcolor-bottom`                | Color de fondo inferior de la barra principal (usado en gradiente).                                                                                                                                                                                   |
| `--wui-menubar-bar-button-borderradius`           | Radio de borde de los botones de la barra principal.                                                                                                                                                                                                  |
| `--wui-menubar-bar-button-bgcolor-out`            | Color de fondo de los botones de la barra principal en estado normal.                                                                                                                                                                                 |
| `--wui-menubar-bar-button-bgcolor-over`           | Color de fondo de los botones de la barra principal en estado hover/focus.                                                                                                                                                                            |
| `--wui-menubar-bar-button-bgcolor-selected`       | Color de fondo de los botones de la barra principal en estado seleccionado.                                                                                                                                                                           |
| `--wui-menubar-bar-button-bgcolor-disabled`       | Color de fondo de los botones de la barra principal en estado deshabilitado.                                                                                                                                                                          |
| `--wui-menubar-bar-button-iconsize`               | Tamaño de los íconos de los botones de la barra principal.                                                                                                                                                                                            |
| `--wui-menubar-bar-button-iconcolor-out`          | Color de los íconos de los botones de la barra principal en estado normal.                                                                                                                                                                            |
| `--wui-menubar-bar-button-iconcolor-over`         | Color de los íconos de los botones de la barra principal en estado hover/focus.                                                                                                                                                                       |
| `--wui-menubar-bar-button-iconcolor-selected`     | Color de los íconos de los botones de la barra principal en estado seleccionado.                                                                                                                                                                      |
| `--wui-menubar-bar-button-iconcolor-disabled`     | Color de los íconos de los botones de la barra principal en estado deshabilitado.                                                                                                                                                                     |
| `--wui-menubar-bar-button-textcolor-out`          | Color del texto de los botones de la barra principal en estado normal.                                                                                                                                                                                |
| `--wui-menubar-bar-button-textcolor-over`         | Color del texto de los botones de la barra principal en estado hover/focus.                                                                                                                                                                           |
| `--wui-menubar-bar-button-textcolor-selected`     | Color del texto de los botones de la barra principal en estado seleccionado.                                                                                                                                                                          |
| `--wui-menubar-bar-button-textcolor-disabled`     | Color del texto de los botones de la barra principal en estado deshabilitado.                                                                                                                                                                         |
| `--wui-menubar-separation-bordercolor`            | Color de la línea de separación entre las secciones de la barra de menú.                                                                                                                                                                              |
| `--wui-menubar-opener-iconsize`                   | Tamaño del ícono del botón abridor de submenú.                                                                                                                                                                                                        |
| `--wui-menubar-opener-openicon-src`               | Fuente del ícono de apertura de submenú<br>(formato: `url()` o `none` para utilizar la fuente predeterminada).                                                                                                                                        |
| `--wui-menubar-close-bgcolor`                     | Color de fondo del botón de cierre del submenú.                                                                                                                                                                                                       |
| `--wui-menubar-close-iconcolor`                   | Color del ícono del botón de cierre del submenú.                                                                                                                                                                                                      |
| `--wui-menubar-closeicon-src`                     | Fuente del ícono del botón de cierre del submenú<br>(formato: `url()` o `none` para utilizar la fuente predeterminada).                                                                                                                               |
| `--wui-menubar-submenu-opener-openicon-src`       | Fuente del ícono de grupo cerrado del submenú<br>(formato: `url()` o `none` para utilizar la fuente predeterminada).                                                                                                                                  |
| `--wui-menubar-submenu-opener-closeicon-src`      | Fuente del ícono de grupo abierto del submenú<br>(formato: `url()` o `none` para utilizar la fuente predeterminada).                                                                                                                                  |
| `--wui-menubar-submenu-borderradius`              | Radio de borde de la barra de submenú.                                                                                                                                                                                                                |
| `--wui-menubar-submenu-bordercolor`               | Color del borde del submenú.                                                                                                                                                                                                                          |
| `--wui-menubar-submenu-bgcolor`                   | Color de fondo del submenú.                                                                                                                                                                                                                           |
| `--wui-menubar-submenu-button-borderradius`       | Radio de borde de los botones del submenú.                                                                                                                                                                                                            |
| `--wui-menubar-submenu-button-bgcolor-out`        | Color de fondo de los botones del submenú en estado normal.                                                                                                                                                                                           |
| `--wui-menubar-submenu-button-bgcolor-over`       | Color de fondo de los botones del submenú en estado hover/focus.                                                                                                                                                                                      |
| `--wui-menubar-submenu-button-bgcolor-selected`   | Color de fondo de los botones del submenú en estado seleccionado.                                                                                                                                                                                     |
| `--wui-menubar-submenu-button-bgcolor-disabled`   | Color de fondo de los botones del submenú en estado deshabilitado.                                                                                                                                                                                    |
| `--wui-menubar-submenu-button-iconsize`           | Tamaño de los íconos de los botones del submenú.                                                                                                                                                                                                      |
| `--wui-menubar-submenu-button-iconcolor-out`      | Color de los íconos de los botones del submenú en estado normal.                                                                                                                                                                                      |
| `--wui-menubar-submenu-button-iconcolor-over`     | Color de los íconos de los botones del submenú en estado hover/focus.                                                                                                                                                                                 |
| `--wui-menubar-submenu-button-iconcolor-selected` | Color de los íconos de los botones del submenú en estado seleccionado.                                                                                                                                                                                |
| `--wui-menubar-submenu-button-iconcolor-disabled` | Color de los íconos de los botones del submenú en estado deshabilitado.                                                                                                                                                                               |
| `--wui-menubar-submenu-button-textcolor-out`      | Color del texto de los botones del submenú en estado normal.                                                                                                                                                                                          |
| `--wui-menubar-submenu-button-textcolor-over`     | Color del texto de los botones del submenú en estado hover/focus.                                                                                                                                                                                     |
| `--wui-menubar-submenu-button-textcolor-selected` | Color del texto de los botones del submenú en estado seleccionado.                                                                                                                                                                                    |
| `--wui-menubar-submenu-button-textcolor-disabled` | Color del texto de los botones del submenú en estado deshabilitado.                                                                                                                                                                                   |
| `--wui-menubar-submenu-button-textsize`           | Tamaño del texto de los botones del submenú.                                                                                                                                                                                                          |
| `--wui-menubar-button-textsize`                   | Tamaño del texto de los botones de la barra y del submenú.                                                                                                                                                                                            |
| `--wui-menubar-tooltip-bgcolor`                   | Color de fondo del tooltip que aparece al pasar el cursor sobre un botón contraído (solo desktop).                                                                                                                                                    |
| `--wui-menubar-tooltip-textcolor`                 | Color del texto del tooltip.                                                                                                                                                                                                                          |
| `--wui-menubar-tooltip-textsize`                  | Tamaño del texto del tooltip de los botones.                                                                                                                                                                                                          |
| `--wui-menubar-bubble-bgcolor`                    | Color de fondo de la burbuja de notificación en los botones.                                                                                                                                                                                          |
| `--wui-menubar-bubble-textcolor`                  | Color del texto de la burbuja de notificación.                                                                                                                                                                                                        |
| `--wui-menubar-bubble-textsize`                   | Tamaño del texto de la burbuja de notificación.                                                                                                                                                                                                       |
| `--wui-menubar-mobile-bar-height`                 | Altura de la barra principal de menú en modo móvil.                                                                                                                                                                                                   |
| `--wui-menubar-mobile-bar-borderradius`           | Radio de las esquinas de la barra principal de menú en modo móvil. Con `--wui-menubar-margin` en `0px` el radio de la barra es `0`.                                                                                                                   |
| `--wui-menubar-mobile-bar-bgcolor-top`            | Color de fondo de la barra principal de menú en modo móvil.                                                                                                                                                                                           |
| `--wui-menubar-mobile-bar-bgcolor-bottom`         | Color de fondo de la barra principal de menú en modo móvil.                                                                                                                                                                                           |
| `--wui-menubar-mobile-bar-button-width`           | Ancho de los botones de la barra principal de menú en modo móvil.                                                                                                                                                                                     |
| `--wui-menubar-mobile-bar-button-height`          | Altura de los botones de la barra principal de menú en modo móvil. La diferencia con `--wui-menubar-mobile-bar-height` define el margen horizontal de la barra.                                                                                       |
| `--wui-menubar-mobile-bar-button-borderradius`    | Radio de las esquinas de los botones de la barra principal de menú en modo móvil.                                                                                                                                                                     |
| `--wui-menubar-mobile-bar-filter`                 | Filtro de fondo (`backdrop-filter`) de la barra principal de menú en modo móvil.                                                                                                                                                                      |
| `--wui-menubar-mobile-submenu-button-textsize`    | Tamaño del texto de los botones del submenú en modo móvil.                                                                                                                                                                                            |

## Implementación

Código CSS:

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

Cabecera HTML:

```html
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/icon/wui-icon-0.17.root.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/icon/wui-icon-0.17.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/menubar/wui-menubar-0.12.root.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/menubar/wui-menubar-0.12.css">
<script type="text/javascript" src="/libraries/wui-js/main/menubar/wui-menubar-0.12.js"></script>
```

Cuerpo HTML:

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
			id: "home",
			iconClass: "wui-icon home-fill",
			label: "Inicio",
			selected: true
		}, {
			id: "tools",
			iconClass: "wui-icon pencil-fill",
			label: "Herramientas",
			options: [{
				id: "users",
				iconClass: "wui-icon palette-fill",
				label: "Colores"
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
				label: "Imágenes"
			}]
		}, {
			id: "settings",
			iconClass: "wui-icon gear-fill",
			label: "Configuración",
			selectable: false
		}, {
			id: "account",
			iconClass: "wui-icon person-circle-fill",
			photoImage: "",
			label: "Cuenta",
			selectable: false
		}, {
			id: "notifications",
			iconClass: "wui-icon bell-fill",
			label: "Notificaciones",
			radio: false
		}, {
			id: "logout",
			iconClass: "wui-icon logout-line",
			label: "Cerrar sesión",
			selectable: false,
			position: "bottom",
			mobile: false
		}],
		onClick: (id) => {
			output.textContent = `Clic - id botón: "${id}"`;
		},
		onSelect: (id) => {
			output.textContent = `Selección - id botón: "${id}"`;
		}
	});
	menubar.init();
}

window.addEventListener("DOMContentLoaded", init);
```

> [!IMPORTANT]
> Si el selector define un elemento que no es de tipo `HTMLDivElement`, el objeto no se inicializará.

> [!TIP]
> Puede revisar este ejemplo funcional en el enlace: [http://docs.wuijs.dev/pages/docs/home/?id=wuijs-demos-main-menubar-submenu&lang=es](http://docs.wuijs.dev/pages/docs/home/?id=wuijs-demos-main-menubar-submenu&lang=es).
