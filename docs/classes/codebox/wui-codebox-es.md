[English](wui-codebox-en.md) | [Español](wui-codebox-es.md)

[wuijs-main-lib](../../README-es.md)

# WUICodebox

Versión: `0.3`

Componente para la implementación de bloques de código con resaltado de sintaxis y botón de copiado, aplicado sobre elementos HTML `<pre>`. Resalta mediante expresiones regulares, sin dependencias externas, los lenguajes `txt`, `json`, `html`, `xml`, `css`, `js`, `ts`, `python`, `ruby`, `php`, `perl`, `bash`, `markdown`, `java`, `kotlin` y `swift`.

## Fuentes

| Tipo | Archivo |
|:----:| ------- |
| JS   | [src/wui-js/main/codebox/wui-codebox-0.3.js](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/codebox/wui-codebox-0.3.js) |
| CSS  | [src/wui-js/main/codebox/wui-codebox-0.3.css](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/codebox/wui-codebox-0.3.css) |
| CSS  | [src/wui-js/main/codebox/wui-codebox-0.3.root.css](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/codebox/wui-codebox-0.3.root.css) |
| CSS  | [src/wui-js/main/codebox/wui-codebox-0.3.styles.css](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/codebox/wui-codebox-0.3.styles.css) |

## Constructor

| Tipo       | Descripción |
| ---------- | ----------- |
| WUICodebox | `WUICodebox([properties])`<br><br>Parámetros:<br>**• properties:** `object` *opcional* |

## Propiedades

| Propiedad          | Tipo      | Valor predeterminado | Descripción |
| ------------------ | --------- | -------------------- | ----------- |
| selector           | `string`  | `".wui-codebox"`     | (get/set)<br><br>Selector CSS que define los elementos HTML `<pre>` a resaltar. Se incluyen todas las coincidencias. |
| type               | `string`  | `"txt"`              | (get/set)<br><br>Lenguaje por defecto, cuando no se detecta desde las clases del elemento. Ver [Detección de lenguaje](#language-detection). |
| style              | `string`  | `"default"`          | (get/set)<br><br>Estilo de colores, escrito en el atributo `data-style` de cada elemento.<br><br>Valores:<br>• `"default"`<br>• `"github"`<br>• `"vscode"`<br>• `"xcode"`<br>• `"theme"`<br><br>Con `"theme"` los colores se heredan de la página: de WUIPluginBodyTheme (variables `--wuiplugin-bodytheme-code-*`) o, sin el complemento, de las variables `--wui-codebox-code-*`. |
| lineNumbering      | `boolean` | `true`               | (get/set)<br><br>Define si se antepone una columna de numeración a cada línea. |
| copyButton         | `boolean` | `true`               | (get/set)<br><br>Define si se inserta un botón de copiado al portapapeles junto a cada elemento. |
| copyButtonPosition | `string`  | `"top-right"`        | (get/set)<br><br>Posición del botón de copiado.<br><br>Valores:<br>• `"top-right"`<br>• `"bottom-right"` |

## Métodos

| Método            | Tipo retorno               | Descripción |
| ----------------- | -------------------------- | ----------- |
| getElements       | `NodeList`                 | `getElements()`<br><br>Retorna los elementos HTML coincidentes con el selector en el último resaltado. |
| getButtonElements | `Array<HTMLButtonElement>` | `getButtonElements()`<br><br>Retorna los botones de copiado asociados a los elementos coincidentes. |
| init              | `void`                     | `init()`<br><br>Inicializa el objeto: asigna los íconos incorporados del botón de copiado si el tema no los define, y llama a `highlightAll()`. |
| highlightContent  | `string`                   | `highlightContent(content[, options])`<br><br>Retorna el HTML resaltado de un texto, sin modificar el DOM.<br><br>Parámetros:<br>**• content:** `string`<br>**• options:** `object` *opcional*, con las opciones `type` y `lineNumbering`, que reemplazan a las del objeto. |
| highlightElement  | `void`                     | `highlightElement(element[, options])`<br><br>Resalta un elemento y crea o reemplaza su botón de copiado.<br><br>Parámetros:<br>**• element:** `HTMLElement`<br>**• options:** `object` *opcional*, con la opción `lineNumbering`. |
| highlightAll      | `void`                     | `highlightAll([options])`<br><br>Vuelve a buscar los elementos del selector y resalta cada uno.<br><br>Parámetros:<br>**• options:** `object` *opcional* |
| destroy           | `void`                     | `destroy()`<br><br>Destructor. Libera la referencia a los elementos, sin eliminarlos del DOM. |

<a name="language-detection"></a>

## Detección de lenguaje

El lenguaje de cada elemento se obtiene de sus clases: cualquier clase distinta de `wui-codebox` que coincida con un lenguaje o alias conocido (`py`, `rb`, `sh`, `md`, `kt`, `jsx`, entre otros). Así, `<pre class="wui-codebox js">` basta para resaltar JavaScript; la propiedad `type` se usa solo cuando ninguna clase coincide.

## Variables CSS

| Variable                               | Descripción |
| -------------------------------------- | ----------- |
| `--wui-codebox-maxheight`              | Altura máxima del bloque de código. |
| `--wui-codebox-borderwidth`            | Grosor del borde del bloque de código. |
| `--wui-codebox-borderradius`           | Radio de borde del bloque de código. |
| `--wui-codebox-bordercolor`            | Color del borde del bloque de código. |
| `--wui-codebox-bgcolor`                | Color de fondo del bloque de código. |
| `--wui-codebox-scroll-bgcolor-out`     | Color de fondo de la barra de desplazamiento en estado normal. |
| `--wui-codebox-scroll-bgcolor-over`    | Color de fondo de la barra de desplazamiento en estado hover/focus. |
| `--wui-codebox-copyicon-src`           | Imagen del ícono del botón de copiado (URL o data URI). Con `none`, `init()` asigna el ícono incorporado. |
| `--wui-codebox-copyicon-color`         | Color del ícono del botón de copiado. |
| `--wui-codebox-copiedicon-src`         | Imagen del ícono del botón de copiado tras copiar (URL o data URI). Con `none`, `init()` asigna el ícono incorporado. |
| `--wui-codebox-copiedicon-color`       | Color del ícono del botón de copiado tras copiar. |
| `--wui-codebox-line-bgcolor-over`      | Color de fondo de la línea en estado hover/focus. |
| `--wui-codebox-linenumber-width`       | Ancho de la columna de numeración de líneas. |
| `--wui-codebox-linenumber-color`       | Color de los números de línea. |
| `--wui-codebox-linenumber-bordercolor` | Color del borde de la columna de numeración de líneas. |
| `--wui-codebox-textcolor`              | Color del texto del bloque de código. |
| `--wui-codebox-textsize`               | Tamaño del texto del bloque de código. |
| `--wui-codebox-code-command`           | Color de resaltado de comandos en el estilo `theme` (`light-dark()`). |
| `--wui-codebox-code-comment`           | Color de resaltado de comentarios en el estilo `theme` (`light-dark()`). |
| `--wui-codebox-code-string`            | Color de resaltado de cadenas de texto en el estilo `theme` (`light-dark()`). |
| `--wui-codebox-code-keyword`           | Color de resaltado de palabras reservadas en el estilo `theme` (`light-dark()`). |
| `--wui-codebox-code-number`            | Color de resaltado de números en el estilo `theme` (`light-dark()`). |
| `--wui-codebox-code-tag`               | Color de resaltado de etiquetas en el estilo `theme` (`light-dark()`). |
| `--wui-codebox-code-attr`              | Color de resaltado de atributos en el estilo `theme` (`light-dark()`). |
| `--wui-codebox-code-selector`          | Color de resaltado de selectores en el estilo `theme` (`light-dark()`). |
| `--wui-codebox-code-property`          | Color de resaltado de propiedades en el estilo `theme` (`light-dark()`). |
| `--wui-codebox-code-function`          | Color de resaltado de funciones en el estilo `theme` (`light-dark()`). |
| `--wui-codebox-code-operator`          | Color de resaltado de operadores en el estilo `theme` (`light-dark()`). |
| `--wui-codebox-code-variable`          | Color de resaltado de variables en el estilo `theme` (`light-dark()`). |
| `--wui-codebox-code-constant`          | Color de resaltado de constantes en el estilo `theme` (`light-dark()`). |
| `--wui-codebox-code-decorator`         | Color de resaltado de decoradores en el estilo `theme` (`light-dark()`). |
| `--wui-codebox-code-type`              | Color de resaltado de tipos en el estilo `theme` (`light-dark()`). |
| `--wui-codebox-code-builtin`           | Color de resaltado de elementos incorporados del lenguaje en el estilo `theme` (`light-dark()`). |
| `--wui-codebox-code-color`             | Color de resaltado de valores de color en el estilo `theme` (`light-dark()`). |
| `--wui-codebox-code-regex`             | Color de resaltado de expresiones regulares en el estilo `theme` (`light-dark()`). |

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

.my-codebox {}

.output {
	font-family: monospace;
}
```

Cabecera HTML:

```html
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/codebox/wui-codebox-0.3.root.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/codebox/wui-codebox-0.3.styles.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/codebox/wui-codebox-0.3.css">
<script type="text/javascript" src="/libraries/wui-js/main/codebox/wui-codebox-0.3.js"></script>
```

Código HTML:

```html
<nav>
	<pre class="wui-codebox js my-codebox">
const sum = (a, b) => {
	return a + b;
};
</pre>
</nav>
```

Código JS:

```js
const init = () => {
	const codebox = new WUICodebox({
		selector: ".wui-codebox.my-codebox",
		//type: "txt",
		style: "github",
		//lineNumbering: true,
		//copyButton: true,
		//copyButtonPosition: "top-right"
	});
	codebox.init();
}

window.addEventListener("DOMContentLoaded", init);
```

> [!IMPORTANT]
> Los estilos `github`, `vscode` y `xcode` se definen en `wui-codebox-0.3.styles.css`, que debe cargarse junto a `wui-codebox-0.3.css`. El cargador `wui.js` lo carga automáticamente.

> [!TIP]
> Puede revisar este ejemplo funcional en el enlace: [http://docs.wuijs.dev/pages/docs/home/?id=wuijs-demos-main-codebox-basic&lang=es](http://docs.wuijs.dev/pages/docs/home/?id=wuijs-demos-main-codebox-basic&lang=es).
