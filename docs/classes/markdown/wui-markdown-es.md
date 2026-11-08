[English](wui-markdown-en.md) | [Español](wui-markdown-es.md)

[wuijs-main-lib](../../README-es.md)

# WUIMarkdown

Versión: `0.3`

Utilidades para la conversión de Markdown a HTML, orientadas a sitios de documentación: títulos con numeración automática e índice compatible con WUITree, tablas, listas anidadas, citas destacadas (`> [!NOTE]`, `TIP`, `IMPORTANT`, `WARNING`, `CAUTION`), bloques de código y reglas de reescritura de enlaces, sin dependencias externas.

## Fuentes

| Tipo | Archivo |
|:----:| ------- |
| JS   | [src/wui-js/main/markdown/wui-markdown-0.3.js](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/markdown/wui-markdown-0.3.js) |
| CSS  | [src/wui-js/main/markdown/wui-markdown-0.3.css](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/markdown/wui-markdown-0.3.css) |
| CSS  | [src/wui-js/main/markdown/wui-markdown-0.3.root.css](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/markdown/wui-markdown-0.3.root.css) |
| CSS  | [src/wui-js/main/markdown/wui-markdown-0.3.texts.css](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/markdown/wui-markdown-0.3.texts.css) |

## Constructor

| Tipo        | Descripción |
| ----------- | ----------- |
| WUIMarkdown | `WUIMarkdown([properties])`<br><br>Parámetros:<br>**• properties:** `object` *opcional* |

## Propiedades

| Propiedad               | Tipo      | Valor predeterminado   | Descripción |
| ----------------------- | --------- | ---------------------- | ----------- |
| content                 | `string`  | `""`                   | (get/set)<br><br>Texto Markdown a convertir. Se puede reemplazar en cada llamada con `parse({ content })`. |
| lang                    | `string`  | `"es"`                 | (get/set)<br><br>Código de idioma de 2 letras, agregado como clase a las citas destacadas (`> [!NOTE]`, etc.), que define el idioma de sus títulos (`wui-markdown-0.3.texts.css`). |
| strict                  | `boolean` | `true`                 | (get/set)<br><br>En `false`, una fila de tabla con todas sus celdas vacías se trata como cuerpo sin encabezado en vez de fila de encabezado. |
| ignoreTitles            | `array`   | `[]`                   | (get/set)<br><br>Líneas de título exactas (ej: `"## Interno"`) cuyo contenido se convierte a HTML pero se excluye del índice y de la numeración. |
| includeOrderInTitles    | `boolean` | `true`                 | (get/set)<br><br>Antepone al texto de cada título su número de orden (`"2.1. Título"`). |
| includeOrderInMainTitle | `boolean` | `false`                | (get/set)<br><br>En `true` incluye también el número de orden de los títulos de nivel 1; en `false` se omite el primer segmento. |
| targetPrefix            | `string`  | `"wui-markdown-title"` | (get/set)<br><br>Prefijo de los atributos `id` generados para los títulos (`{prefijo}-{orden}`, con los puntos reemplazados por guiones). |
| preClass                | `string`  | `"wui-codebox"`        | (get/set)<br><br>Clase aplicada a los bloques `<pre>` generados, que permite resaltarlos con WUICodebox. |
| forceAbsolutePaths      | `boolean` | `false`                | (get/set)<br><br>Resuelve las URL relativas de enlaces e imágenes contra la URL del documento (`parse({ source })`). |
| githubUserContent       | `boolean` | `false`                | (get/set)<br><br>Reescribe las URL `github.com/.../blob/...` a sus equivalentes `raw.githubusercontent.com`. |
| linkRules               | `array`   | `[]`                   | (get/set)<br><br>Reglas de reescritura de enlaces `[{ regexp, href, target, onclick }]`. La primera regla coincidente reemplaza los atributos `href`, `target` y `onclick` del enlace; la URL original se conserva en `data-href`. |

## Métodos

| Método | Tipo retorno | Descripción |
| ------ | ------------ | ----------- |
| init   | `void`       | `init()`<br><br>Inicializa el objeto: asigna los íconos incorporados de las citas destacadas si el tema no los define. |
| parse  | `object`     | `parse([options])`<br><br>Convierte el texto Markdown y retorna `{ index, htmlContent }`, donde `index` es un arreglo de nodos compatible con WUITree (`{ id, text, nodes }`) construido desde los títulos.<br><br>Parámetros:<br>**• options:** `object` *opcional*, con las mismas opciones del objeto (excepto `preClass`) más `source`, la URL del documento. |

## Variables CSS

| Variable                                       | Descripción |
| ---------------------------------------------- | ----------- |
| `--wui-markdown-lineheight`                    | Altura de línea del documento. |
| `--wui-markdown-textfont`                      | Fuente del texto del documento. |
| `--wui-markdown-textweight`                    | Grosor del texto del documento. |
| `--wui-markdown-textcolor`                     | Color del texto del documento. |
| `--wui-markdown-title1-textfont`               | Fuente del texto de los títulos de nivel 1. |
| `--wui-markdown-title1-textsize`               | Tamaño del texto de los títulos de nivel 1. |
| `--wui-markdown-title1-textweight`             | Grosor del texto de los títulos de nivel 1. |
| `--wui-markdown-title1-textcolor`              | Color del texto de los títulos de nivel 1. |
| `--wui-markdown-title2-textfont`               | Fuente del texto de los títulos de nivel 2. |
| `--wui-markdown-title2-textsize`               | Tamaño del texto de los títulos de nivel 2. |
| `--wui-markdown-title2-textweight`             | Grosor del texto de los títulos de nivel 2. |
| `--wui-markdown-title2-textcolor`              | Color del texto de los títulos de nivel 2. |
| `--wui-markdown-title3-textfont`               | Fuente del texto de los títulos de nivel 3. |
| `--wui-markdown-title3-textsize`               | Tamaño del texto de los títulos de nivel 3. |
| `--wui-markdown-title3-textweight`             | Grosor del texto de los títulos de nivel 3. |
| `--wui-markdown-title3-textcolor`              | Color del texto de los títulos de nivel 3. |
| `--wui-markdown-hline-width`                   | Grosor de la línea horizontal. |
| `--wui-markdown-hline-color`                   | Color de la línea horizontal. |
| `--wui-markdown-table-valign`                  | Alineación vertical del contenido de las tablas. |
| `--wui-markdown-table-borderradius`            | Radio de borde de las tablas. |
| `--wui-markdown-table-bordercolor`             | Color del borde de las tablas. |
| `--wui-markdown-table-scroll-bgcolor-out`      | Color de fondo de la barra de desplazamiento de las tablas en estado normal. |
| `--wui-markdown-table-scroll-bgcolor-over`     | Color de fondo de la barra de desplazamiento de las tablas en estado hover/focus. |
| `--wui-markdown-table-header-bordercolor`      | Color del borde del encabezado de las tablas. |
| `--wui-markdown-table-header-textalign`        | Alineación horizontal del texto del encabezado de las tablas. |
| `--wui-markdown-table-rows-bordercolor`        | Color del borde de las filas de las tablas. |
| `--wui-markdown-table-rows-bgcolor-even`       | Color de fondo de las filas pares de las tablas. |
| `--wui-markdown-table-rows-bgcolor-over`       | Color de fondo de las filas de las tablas en estado hover/focus. |
| `--wui-markdown-blockquote-iconsize`           | Tamaño del ícono de las citas. |
| `--wui-markdown-blockquote-radius`             | Radio de borde de las citas. |
| `--wui-markdown-blockquote-border`             | Grosor del borde de las citas. |
| `--wui-markdown-blockquote-borderleft`         | Grosor del borde izquierdo de las citas. |
| `--wui-markdown-blockquote-bordercolor`        | Color del borde de las citas. |
| `--wui-markdown-blockquote-bgcolor`            | Color de fondo de las citas. |
| `--wui-markdown-blockquote-padding`            | Margen interior de las citas. |
| `--wui-markdown-blockquote-default-altcolor`   | Color de acento (borde izquierdo, ícono y título) de las citas sin tipo. |
| `--wui-markdown-blockquote-note-altcolor`      | Color de acento (borde izquierdo, ícono y título) de las citas `NOTE`. |
| `--wui-markdown-blockquote-noteicon-src`       | Imagen del ícono de las citas `NOTE` (URL o data URI). Con `none`, `init()` asigna el ícono incorporado. |
| `--wui-markdown-blockquote-tip-altcolor`       | Color de acento (borde izquierdo, ícono y título) de las citas `TIP`. |
| `--wui-markdown-blockquote-tipicon-src`        | Imagen del ícono de las citas `TIP` (URL o data URI). Con `none`, `init()` asigna el ícono incorporado. |
| `--wui-markdown-blockquote-important-altcolor` | Color de acento (borde izquierdo, ícono y título) de las citas `IMPORTANT`. |
| `--wui-markdown-blockquote-importanticon-src`  | Imagen del ícono de las citas `IMPORTANT` (URL o data URI). Con `none`, `init()` asigna el ícono incorporado. |
| `--wui-markdown-blockquote-warning-altcolor`   | Color de acento (borde izquierdo, ícono y título) de las citas `WARNING`. |
| `--wui-markdown-blockquote-warningicon-src`    | Imagen del ícono de las citas `WARNING` (URL o data URI). Con `none`, `init()` asigna el ícono incorporado. |
| `--wui-markdown-blockquote-caution-altcolor`   | Color de acento (borde izquierdo, ícono y título) de las citas `CAUTION`. |
| `--wui-markdown-blockquote-cautionicon-src`    | Imagen del ícono de las citas `CAUTION` (URL o data URI). Con `none`, `init()` asigna el ícono incorporado. |
| `--wui-markdown-code-borderradius`             | Radio de borde del código en línea. |
| `--wui-markdown-code-bordercolor`              | Color del borde del código en línea. |
| `--wui-markdown-code-bgcolor`                  | Color de fondo del código en línea. |
| `--wui-markdown-code-textsize`                 | Tamaño del texto del código en línea. |
| `--wui-markdown-codebox-maxheight`             | Altura máxima de los bloques de código. |
| `--wui-markdown-codebox-borderradius`          | Radio de borde de los bloques de código. |
| `--wui-markdown-codebox-bordercolor`           | Color del borde de los bloques de código. |
| `--wui-markdown-codebox-bgcolor`               | Color de fondo de los bloques de código. |
| `--wui-markdown-codebox-scroll-bgcolor-out`    | Color de fondo de la barra de desplazamiento de los bloques de código en estado normal. |
| `--wui-markdown-codebox-scroll-bgcolor-over`   | Color de fondo de la barra de desplazamiento de los bloques de código en estado hover/focus. |
| `--wui-markdown-codebox-textcolor`             | Color del texto de los bloques de código. |
| `--wui-markdown-codebox-textsize`              | Tamaño del texto de los bloques de código. |
| `--wui-markdown-link-textcolor-out`            | Color del texto de los enlaces en estado normal. |
| `--wui-markdown-link-textcolor-hover`          | Color del texto de los enlaces en estado hover. |
| `--wui-markdown-link-textdecoration-out`       | Decoración del texto de los enlaces en estado normal. |
| `--wui-markdown-link-textdecoration-hover`     | Decoración del texto de los enlaces en estado hover. |
| `--wui-markdown-iframe-maxheight`              | Altura máxima de los marcos `<iframe>`. |
| `--wui-markdown-iframe-borderradius`           | Radio de borde de los marcos `<iframe>`. |
| `--wui-markdown-iframe-bordercolor`            | Color del borde de los marcos `<iframe>`. |
| `--wui-markdown-iframe-bgcolor`                | Color de fondo de los marcos `<iframe>`. |
| `--wui-markdown-iframe-textcolor`              | Color del texto de los marcos `<iframe>`. Se aplica al `body` de cada marco del mismo origen al cargarse y al cambiar el esquema de color claro/oscuro; los marcos de otro origen se omiten. |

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

.my-markdown {}

.output {
	font-family: monospace;
}
```

Cabecera HTML:

```html
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/markdown/wui-markdown-0.3.root.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/markdown/wui-markdown-0.3.texts.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/markdown/wui-markdown-0.3.css">
<script type="text/javascript" src="/libraries/wui-js/main/markdown/wui-markdown-0.3.js"></script>
```

Código HTML:

```html
<nav>
	<div class="wui-markdown my-markdown"></div>
	<div class="output"></div>
</nav>
```

Código JS:

```js
const init = () => {
	const container = document.body.querySelector(".my-markdown");
	const output = document.body.querySelector(".output");
	const markdown = new WUIMarkdown({
		content: "# Título\n\n## Sección\n\n> [!NOTE]\n> Texto de la nota.",
		lang: "es",
		//strict: true,
		//ignoreTitles: [],
		//includeOrderInTitles: true,
		//includeOrderInMainTitle: false,
		//targetPrefix: "wui-markdown-title",
		//preClass: "wui-codebox",
		//forceAbsolutePaths: false,
		//githubUserContent: false,
		//linkRules: []
	});
	markdown.init();
	const { index, htmlContent } = markdown.parse();
	container.innerHTML = htmlContent;
	output.textContent = `Índice: ${JSON.stringify(index)}`;
}

window.addEventListener("DOMContentLoaded", init);
```

> [!IMPORTANT]
> El contenedor del HTML generado debe tener la clase `wui-markdown` para aplicar los estilos.

> [!IMPORTANT]
> Los títulos traducidos de las citas destacadas se definen en `wui-markdown-0.3.texts.css`, que debe cargarse junto a `wui-markdown-0.3.css`. El cargador `wui.js` lo carga automáticamente.

> [!TIP]
> Puede revisar este ejemplo funcional en el enlace: [http://docs.wuijs.dev/pages/docs/home/?id=wuijs-demos-main-markdown-basic&lang=es](http://docs.wuijs.dev/pages/docs/home/?id=wuijs-demos-main-markdown-basic&lang=es).
