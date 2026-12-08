[English](wui-form-en.md) | [Español](wui-form-es.md)

[wuijs-main-lib](../../README-es.md)

# WUIForm

Versión: `0.18`

Componente para la implementación de formularios de datos. Este componente permite la implementación de elementos HTML de entrada de datos tales como `<input>`, `<select>` y `<textarea>` y objetos de la librería WUI como `WUISelectpicker`, `WUIDatepicker`, `WUITimepicker`, `WUIColorpicker`, `WUISwitch`, `WUIIntensity` y `WUIButton`.

## Fuentes

| Tipo | Archivo |
|:----:| ------- |
| JS   | [src/wui-js/main/form/wui-form-0.18.js](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/form/wui-form-0.18.js) |
| CSS  | [src/wui-js/main/form/wui-form-0.18.css](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/form/wui-form-0.18.css) |
| CSS  | [src/wui-js/main/form/wui-form-0.18.root.css](https://github.com/wui-js/wuijs-main-lib/blob/main/src/wui-js/main/form/wui-form-0.18.root.css) |

## Constructor

| Tipo    | Descripción |
| ------- | ----------- |
| WUIForm | `WUIForm([properties])`<br><br>Parámetros:<br>**• properties:** `object` |

## Propiedades

| Propiedad          | Tipo       | Valor predeterminado | Descripción |
| ------------------ | ---------- | -------------------- | ----------- |
| selector           | `string`   | `".wui-form"`        | (get/set)<br><br>Selector CSS que define el elemento HTML contenedor del formulario. En caso de existir más de un elemento coincidente con el selector se incluirá únicamente la primera coincidencia. |
| bodyItems          | `array`    | `[]`                 | (get/set)<br><br>Arreglo de conjuntos de campos (`{ items: [...] }`) que describen declarativamente el cuerpo del formulario. Se utiliza como valor por defecto del parámetro `bodyItems` de `buildHtml()`. |
| footerItems        | `array`    | `[]`                 | (get/set)<br><br>Arreglo de descriptores de botones/enlaces del pie del formulario. Se utiliza como valor por defecto del parámetro `footerItems` de `buildHtml()`. |
| fieldsetBackground | `boolean`  | `true`               | (get/set)<br><br>Define si los conjuntos de campos (`fieldset`) muestran el fondo `--wui-form-fieldset-bgcolor`. En `false` agrega la clase `transparent-fieldsets` al elemento principal al ejecutar `init()`. Para un conjunto puntual se usa la opción `background` de `bodyItems`. |
| fieldLayout          | `string`   | `"stack"`            | (get/set)<br><br>Orden de la etiqueta y la entrada de datos de los campos. Se aplica al ejecutar `init()`.<br><br>Valores:<br>• `"stack"`, en columna, excepto los campos con la clase `inline`.<br>• `"inline"`, en fila, excepto los campos con la clase `stack` (agrega `inline-fields` al elemento principal).<br>• `"auto"`, como `"inline"` y, en móvil (ancho de hasta 767px), como `"stack"`. |
| fieldStyle         | `string`   | `"box"`              | (get/set)<br><br>Estilo de los campos del formulario. Agrega las clases CSS correspondientes al elemento principal del formulario al ejecutar `init()`.<br><br>Valores:<br>• `"box"`, campo en caja (`box-fields`). El relleno, el borde y las esquinas se definen con las variables CSS `--wui-form-input-bgcolor-*`, `--wui-form-input-bordercolor-*` y `--wui-form-input-borderradius`: con `--wui-form-input-bordercolor-out` transparente el borde solo aparece en hover y foco (relleno), y con `--wui-form-input-borderradius` igual a la mitad de `--wui-form-input-height` las esquinas quedan redondeadas.<br>• `"line"`, línea inferior (`line-fields`). |
| submit             | `boolean`  | `true`               | (get/set)<br><br>Define si el formulario debe enviarse de forma nativa al ocurrir el evento submit. |
| onScrolling        | `function` | `null`               | (get/set)<br><br>Función que se ejecuta al desplazar el contenido del cuerpo del formulario. |
| onSubmit           | `function` | `null`               | (get/set)<br><br>Función que se ejecuta al enviar el formulario. |

## Métodos

| Método        | Tipo retorno                                               | Descripción |
| ------------- | ---------------------------------------------------------- | ----------- |
| getElement    | `HTMLElement`                                              | `getElement()`<br><br>Retorna el elemento HTML contenedor del objeto. |
| getForm       | `HTMLFormElement`                                          | `getForm()`<br><br>Retorna el elemento HTML `<form>`. |
| getFormData   | `FormData`                                                 | `getFormData()`<br><br>Retorna los datos del formulario. |
| getHeader     | `HTMLElement`                                              | `getHeader()`<br><br>Retorna el elemento HTML de la sección de la cabecera del formulario. |
| getBody       | `HTMLElement`                                              | `getBody()`<br><br>Retorna el elemento HTML de la sección del cuerpo del formulario. |
| getFooter     | `HTMLElement`                                              | `getFooter()`<br><br>Retorna el elemento HTML de la sección del pie del formulario. |
| getField      | `HTMLElement`                                              | `getField(name[, position])`<br><br>Parámetros:<br>**• name:** `string`<br>**• position:** `number` (opcional, por defecto `0`)<br><br>Retorna el elemento HTML contenedor del campo identificado por el nombre del campo de entrada. Para campos de tipo arreglo (`name="...[]"`), `position` selecciona la ocurrencia a la que apuntar. |
| getIcon       | `HTMLElement`                                              | `getIcon(name[, position])`<br><br>Parámetros:<br>**• name:** `string`<br>**• position:** `number` (opcional, por defecto `0`)<br><br>Retorna el elemento HTML de la sección del ícono del campo identificado por el nombre del campo de entrada. Para campos de tipo arreglo (`name="...[]"`), `position` selecciona la ocurrencia a la que apuntar. |
| getRightIcon  | `HTMLElement`                                              | `getRightIcon(name[, position])`<br><br>Parámetros:<br>**• name:** `string`<br>**• position:** `number` (opcional, por defecto `0`)<br><br>Retorna el elemento HTML de la sección del ícono final del campo identificado por el nombre del campo de entrada. Para campos de tipo arreglo (`name="...[]"`), `position` selecciona la ocurrencia a la que apuntar. |
| getLabel      | `HTMLLabelElement`                                         | `getLabel(name[, position])`<br><br>Parámetros:<br>**• name:** `string`<br>**• position:** `number` (opcional, por defecto `0`)<br><br>Retorna el elemento HTML de la sección de la etiqueta del campo identificado por el nombre del campo de entrada. Para campos de tipo arreglo (`name="...[]"`), `position` selecciona la ocurrencia a la que apuntar. |
| getInput      | `HTMLInputElement\|HTMLSelectElement\|HTMLTextAreaElement` | `getInput(name[, position])`<br><br>Parámetros:<br>**• name:** `string`<br>**• position:** `number` (opcional, por defecto `0`)<br><br>Retorna el elemento HTML de la sección del campo de entrada identificado por el nombre del campo de entrada. Para campos de tipo arreglo (`name="...[]"`), `position` selecciona la ocurrencia a la que apuntar. |
| getComponent  | `HTMLElement`                                              | `getComponent(name[, position])`<br><br>Parámetros:<br>**• name:** `string`<br>**• position:** `number` (opcional, por defecto `0`)<br><br>Retorna el elemento HTML raíz del componente WUI (`wui-selectpicker`, `wui-datepicker`, `wui-timepicker`, `wui-colorpicker`, `wui-avatarpicker`, `wui-switch` o `wui-intensity`) del campo identificado por el nombre del campo de entrada, o `null` si el campo no contiene un componente. Para campos de tipo arreglo (`name="...[]"`), `position` selecciona la ocurrencia a la que apuntar. |
| getData       | `HTMLDataElement`                                          | `getData(name[, position])`<br><br>Parámetros:<br>**• name:** `string`<br>**• position:** `number` (opcional, por defecto `0`)<br><br>Retorna el elemento HTML de la sección de datos del campo identificado por el atributo `name` del elemento `<data>`. Para campos de tipo arreglo (`name="...[]"`), `position` selecciona la ocurrencia a la que apuntar. |
| getText       | `HTMLElement`                                              | `getText(name[, position])`<br><br>Parámetros:<br>**• name:** `string`<br>**• position:** `number` (opcional, por defecto `0`)<br><br>Retorna el elemento HTML de texto auxiliar identificado por el atributo `name` del elemento `<data>`. Para campos de tipo arreglo (`name="...[]"`), `position` selecciona la ocurrencia a la que apuntar. |
| getValue      | `string`                                                   | `getValue(name[, position])`<br><br>Parámetros:<br>**• name:** `string`<br>**• position:** `number` (opcional, por defecto `0`)<br><br>Retorna el valor del campo de entrada identificado por el nombre del campo de entrada o el valor del campo de salida identificado por el atributo `name` del elemento `<data>`. Para campos de tipo arreglo (`name="...[]"`), `position` selecciona la ocurrencia a la que apuntar. |
| setType       | `void`                                                     | `setType(name, type[, position])`<br><br>Parámetros:<br>**• name:** `string`<br>**• type:** `string`<br>**• position:** `number` (opcional, por defecto `0`)<br><br>Establece el tipo del campo de entrada identificado por el nombre del campo de entrada mediante el atributo `type` de la etiqueta `<input>`. Para campos de tipo arreglo (`name="...[]"`), `position` selecciona la ocurrencia a la que apuntar. |
| setValue      | `HTMLInputElement\|HTMLSelectElement\|HTMLTextAreaElement` | `setValue(name, value[, position])`<br><br>Parámetros:<br>**• name:** `string`<br>**• value:** `string`<br>**• position:** `number` (opcional, por defecto `0`)<br><br>Establece el valor del campo de entrada identificado por el nombre del campo de entrada. Para campos de tipo arreglo (`name="...[]"`), `position` selecciona la ocurrencia a la que apuntar. |
| setData       | `HTMLDataElement`                                          | `setData(name, value[, position])`<br><br>Parámetros:<br>**• name:** `string`<br>**• value:** `mixed`<br>**• position:** `number` (opcional, por defecto `0`)<br><br>Establece el valor del elemento HTML de la sección de datos del campo identificado por el atributo `name` del elemento `<data>`. Para campos de tipo arreglo (`name="...[]"`), `position` selecciona la ocurrencia a la que apuntar. |
| setText       | `HTMLElement`                                              | `setText(name, value[, position])`<br><br>Parámetros:<br>**• name:** `string`<br>**• value:** `string`<br>**• position:** `number` (opcional, por defecto `0`)<br><br>Establece el contenido del elemento HTML de texto auxiliar identificado por el atributo `name` del elemento `<data>`. Para campos de tipo arreglo (`name="...[]"`), `position` selecciona la ocurrencia a la que apuntar. |
| setEnabled    | `void`                                                     | `setEnabled(name, value[, position])`<br><br>Parámetros:<br>**• name:** `string`<br>**• value:** `boolean`<br>**• position:** `number` (opcional, por defecto `0`)<br><br>Habilita o deshabilita el campo identificado por el nombre del campo de entrada. Para campos de tipo arreglo (`name="...[]"`), `position` selecciona la ocurrencia a la que apuntar. |
| buildHtml     | `void`                                                     | `buildHtml([{ bodyItems, footerItems }])`<br><br>Parámetros:<br>**• bodyItems:** `array` (opcional, por defecto `this.bodyItems`)<br>**• footerItems:** `array` (opcional, por defecto `this.footerItems`)<br><br>Construye el HTML del cuerpo y del pie del formulario a partir de descriptores declarativos, sin instanciar los objetos WUI/JS de cada campo (eso corresponde al consumidor, sobre el HTML ya construido). Se invoca automáticamente desde `init()`. Ver [Construcción declarativa con `buildHtml()`](#wui-form-buildhtml) más abajo. |
| init          | `void`                                                     | `init()`<br><br>Inicializa el formulario: ejecuta `buildHtml()`, aplica las clases de estilo y conecta el evento `submit`. |
| reset         | `void`                                                     | `reset()`<br><br>Restablece los valores del formulario. |
| focus         | `void`                                                     | `focus(name[, position])`<br><br>Parámetros:<br>**• name:** `string`<br>**• position:** `number` (opcional, por defecto `0`)<br><br>Establece el foco en el campo identificado por el nombre del campo de entrada. Para campos de tipo arreglo (`name="...[]"`), `position` selecciona la ocurrencia a la que apuntar. |
| blur          | `void`                                                     | `blur(name[, position])`<br><br>Parámetros:<br>**• name:** `string`<br>**• position:** `number` (opcional, por defecto `0`)<br><br>Quita el foco del campo identificado por el nombre del campo de entrada. Para campos de tipo arreglo (`name="...[]"`), `position` selecciona la ocurrencia a la que apuntar. |
| closeKeyboard | `void`                                                     | `closeKeyboard()`<br><br>Quita el foco del elemento activo, cerrando el teclado en pantalla en dispositivos móviles. |
| change        | `void`                                                     | `change(name[, position])`<br><br>Parámetros:<br>**• name:** `string`<br>**• position:** `number` (opcional, por defecto `0`)<br><br>Desencadena el evento change en el campo identificado por el nombre del campo de entrada. Para campos de tipo arreglo (`name="...[]"`), `position` selecciona la ocurrencia a la que apuntar. |
| autosize      | `void`                                                     | `autosize(name[, position])`<br><br>Parámetros:<br>**• name:** `string`<br>**• position:** `number` (opcional, por defecto `0`)<br><br>Ajusta automáticamente la altura de un campo de texto `<textarea>` identificado por el nombre del campo de entrada. Para campos de tipo arreglo (`name="...[]"`), `position` selecciona la ocurrencia a la que apuntar. |
| destroy       | `void`                                                     | `destroy()`<br><br>Destructor. |

## Compatibilidad v0.16

Los nombres de la versión `0.16` se mantienen como alias que delegan en los nombres actuales, incluso en el constructor.
Están obsoletos y pueden eliminarse en una versión futura.

| Nombre `0.16` | Nombre actual |
| ------------- | ------------- |
| fieldMode     | fieldLayout   |

## Variables CSS

| Variable                                         | Descripción |
| ------------------------------------------------ | ----------- |
| `--wui-form-header-bordercolor`                  | Color del borde de la cabecera del formulario. |
| `--wui-form-header-titlecolor`                   | Color del texto del título en la cabecera del formulario. |
| `--wui-form-body-scroll-bgcolor-out`             | Color de fondo de la barra de desplazamiento del cuerpo en estado normal. |
| `--wui-form-body-scroll-bgcolor-over`            | Color de fondo de la barra de desplazamiento del cuerpo en estado hover/activo. |
| `--wui-form-textsize`                            | Tamaño del texto del formulario: leyendas, campos, textos, mensajes y enlaces `.link`. |
| `--wui-form-smalltextsize`                       | Tamaño del texto de los textos y mensajes `.small`. |
| `--wui-form-outertext-borderradius`              | Radio de borde de los textos externos (`.outertext`) del cuerpo del formulario. |
| `--wui-form-outertext-borderwidth`               | Ancho del borde de los textos externos (`.outertext`). |
| `--wui-form-outertext-bordercolor`               | Color del borde de los textos externos (`.outertext`). |
| `--wui-form-outertext-textcolor`                 | Color del texto de los textos externos (`.outertext`). |
| `--wui-form-fieldset-bgcolor`                    | Color de fondo de los conjuntos de campos (`fieldset`). |
| `--wui-form-fieldset-borderradius`               | Radio de borde de los conjuntos de campos (`fieldset`). |
| `--wui-form-legend-texttransform`                | Transformación de texto para las leyendas (legend) de los conjuntos de campos. |
| `--wui-form-legend-textcolor`                    | Color del texto de las leyendas (legend) de los conjuntos de campos. |
| `--wui-form-label-inline-width`                  | Ancho de la columna izquierda (ícono izquierdo y etiqueta) de los campos en fila (clase `inline`, o `fieldLayout` `inline` o `auto`). |
| `--wui-form-label-inline-lines`                  | Cantidad máxima de líneas de la etiqueta en los campos en fila con la clase `clamp` (o dentro de un formulario con `clamp-fields`). La etiqueta se centra y, pasada esa cantidad, el texto se corta. |
| `--wui-form-label-textcolor-out`                 | Color del texto de las etiquetas (label) en estado normal. |
| `--wui-form-label-textcolor-focus`               | Color del texto de las etiquetas (label) en estado focus. |
| `--wui-form-label-textcolor-notempty`            | Color del texto de las etiquetas (label) cuando el campo no está vacío. |
| `--wui-form-label-textcolor-disabled`            | Color del texto de las etiquetas (label) en estado deshabilitado. |
| `--wui-form-input-height`                        | Altura exterior de los campos de entrada (incluye el borde de `--wui-form-input-borderwidth`); también es la altura de los botones dentro de los campos. |
| `--wui-form-input-borderwidth`                   | Ancho del borde de los campos de entrada. |
| `--wui-form-input-borderradius`                  | Radio de borde de los campos de entrada. |
| `--wui-form-input-bordercolor-out`               | Color del borde de los campos de entrada en estado normal. |
| `--wui-form-input-bordercolor-focus`             | Color del borde de los campos de entrada en estado focus. |
| `--wui-form-input-bordercolor-invalid`           | Color del borde de los campos de entrada cuando son inválidos, incluidos `wui-switch` y `wui-colorpicker` en campos en fila. |
| `--wui-form-input-bordercolor-disabled`          | Color del borde de los campos de entrada en estado deshabilitado. |
| `--wui-form-input-bgcolor-out`                   | Color de fondo de los campos de entrada en estado normal. |
| `--wui-form-input-bgcolor-focus`                 | Color de fondo de los campos de entrada en estado focus. |
| `--wui-form-input-bgcolor-disabled`              | Color de fondo de los campos de entrada en estado deshabilitado. |
| `--wui-form-input-textcolor-out`                 | Color del texto de los campos de entrada en estado normal. |
| `--wui-form-input-textcolor-over`                | Color del texto de los campos de entrada en estado hover. |
| `--wui-form-input-textcolor-disabled`            | Color del texto de los campos de entrada en estado deshabilitado. |
| `--wui-form-date-opener-iconsize`                | Tamaño del ícono de apertura del selector de fecha. |
| `--wui-form-date-opener-iconcolor-out`           | Color del ícono de apertura del selector de fecha en estado normal. |
| `--wui-form-date-opener-iconcolor-over`          | Color del ícono de apertura del selector de fecha en estado hover. |
| `--wui-form-date-opener-iconcolor-disabled`      | Color del ícono de apertura del selector de fecha en estado deshabilitado. |
| `--wui-form-date-opener-openicon-src`            | Fuente del ícono de apertura del selector de fecha<br>(formato: `url()` o `none` para utilizar la fuente predeterminada). |
| `--wui-form-date-opener-closeicon-src`           | Fuente del ícono de cierre del selector de fecha<br>(formato: `url()` o `none` para utilizar la fuente predeterminada). |
| `--wui-form-time-opener-iconsize`                | Tamaño del ícono de apertura del selector de hora. |
| `--wui-form-time-opener-iconcolor-out`           | Color del ícono de apertura del selector de hora en estado normal. |
| `--wui-form-time-opener-iconcolor-over`          | Color del ícono de apertura del selector de hora en estado hover. |
| `--wui-form-time-opener-iconcolor-disabled`      | Color del ícono de apertura del selector de hora en estado deshabilitado. |
| `--wui-form-time-opener-openicon-src`            | Fuente del ícono de apertura del selector de hora<br>(formato: `url()` o `none` para utilizar la fuente predeterminada). |
| `--wui-form-time-opener-closeicon-src`           | Fuente del ícono de cierre del selector de hora<br>(formato: `url()` o `none` para utilizar la fuente predeterminada). |
| `--wui-form-range-thumb-size`                    | Tamaño del pulgar (thumb) del control de rango (range). |
| `--wui-form-range-thumb-bgcolor-out`             | Color de fondo del pulgar del control de rango en estado normal. |
| `--wui-form-range-thumb-bgcolor-over`            | Color de fondo del pulgar del control de rango en estado hover. |
| `--wui-form-range-thumb-bgcolor-disabled`        | Color de fondo del pulgar del control de rango en estado deshabilitado. |
| `--wui-form-range-trackbar-height`               | Altura de la barra de pista (trackbar) del control de rango. |
| `--wui-form-range-trackbar-borderwidth`          | Ancho del borde de la barra de pista del control de rango. |
| `--wui-form-range-trackbar-bordercolor-out`      | Color del borde de la barra de pista del control de rango en estado normal. |
| `--wui-form-range-trackbar-bordercolor-focus`    | Color del borde de la barra de pista del control de rango en estado focus. |
| `--wui-form-range-trackbar-bordercolor-disabled` | Color del borde de la barra de pista del control de rango en estado deshabilitado. |
| `--wui-form-range-trackbar-bgcolor-out`          | Color de fondo de la barra de pista del control de rango en estado normal. |
| `--wui-form-range-trackbar-bgcolor-focus`        | Color de fondo de la barra de pista del control de rango en estado de enfoque. |
| `--wui-form-range-trackbar-bgcolor-disabled`     | Color de fondo de la barra de pista del control de rango en estado deshabilitado. |
| `--wui-form-select-opener-iconsize`              | Tamaño del ícono de apertura del selector (select). |
| `--wui-form-select-opener-iconcolor-out`         | Color del ícono de apertura del selector en estado normal. |
| `--wui-form-select-opener-iconcolor-over`        | Color del ícono de apertura del selector en estado hover. |
| `--wui-form-select-opener-iconcolor-disabled`    | Color del ícono de apertura del selector en estado deshabilitado. |
| `--wui-form-select-opener-openicon-src`          | Fuente del ícono de apertura del selector<br>(formato: `url()` o `none` para utilizar la fuente predeterminada). |
| `--wui-form-select-opener-closeicon-src`         | Fuente del ícono de cierre del selector<br>(formato: `url()` o `none` para utilizar la fuente predeterminada). |
| `--wui-form-data-textcolor-out`                  | Color del texto de los elementos de datos (data) en estado normal. |
| `--wui-form-data-textcolor-disabled`             | Color del texto de los elementos de datos (data) en estado deshabilitado. |
| `--wui-form-progress-borderwidth`                | Ancho del borde de las barras de progreso (progress). |
| `--wui-form-progress-bordercolor`                | Color del borde de las barras de progreso. |
| `--wui-form-progress-valuecolor`                 | Color del valor/relleno de las barras de progreso. En barras indeterminadas (sin atributo `value`), color del centro del degradado animado. |
| `--wui-form-progress-bgcolor`                    | Color de fondo de las barras de progreso. En barras indeterminadas (sin atributo `value`), color de los extremos del degradado animado. |
| `--wui-form-button-minwidth`                     | Ancho mínimo de los botones de acción del formulario. |
| `--wui-form-button-smallwidth`                   | Ancho mínimo de los botones de los campos que solo contienen un ícono. |
| `--wui-form-button-textsize`                     | Tamaño del texto de los botones de los campos. |
| `--wui-form-button-bordercolor-out` | Color del borde de los botones de la cabecera y el cuerpo sin estilo `submit` ni `danger`, unidos o no, en estado normal. |
| `--wui-form-button-bordercolor-disabled` | Color del borde de los botones deshabilitados de la cabecera y el cuerpo. |
| `--wui-form-button-bordercolor-submit-out` | Color del borde de los botones `submit` de la cabecera y el cuerpo, en estado normal. |
| `--wui-form-button-bordercolor-danger-out` | Color del borde de los botones `danger` de la cabecera y el cuerpo, en estado normal. |
| `--wui-form-button-bordercolor-danger-over` | Color del borde de los botones `danger` de la cabecera y el cuerpo, en estado hover/focus. |
| `--wui-form-button-bgcolor-out` | Color de fondo de los botones de la cabecera y el cuerpo sin estilo `submit` ni `danger`, en estado normal. |
| `--wui-form-button-bgcolor-over` | Color de fondo de los botones de la cabecera y el cuerpo sin estilo `submit` ni `danger`, en estado hover/focus. |
| `--wui-form-text-textcolor-out`                  | Color del texto auxiliar en estado normal. |
| `--wui-form-text-textcolor-disabled`             | Color del texto auxiliar en estado deshabilitado. |
| `--wui-form-text-linkcolor-out`                  | Color de los enlaces en el texto auxiliar en estado normal. |
| `--wui-form-text-linkcolor-highlight`            | Color de los enlaces en el texto auxiliar al resaltar. |
| `--wui-form-message-shadow`                      | Sombra (`box-shadow`) de los mensajes del formulario. |
| `--wui-form-message-bgcolor`                     | Color de fondo de los mensajes del formulario. |
| `--wui-form-message-textcolor`                   | Color del texto de los mensajes del formulario. |
| `--wui-form-message-textsize`                    | Tamaño del texto de los mensajes del formulario. |
| `--wui-form-message-highlight-bgcolor`           | Color de fondo resaltado de los mensajes del formulario. |
| `--wui-form-message-highlight-textcolor`         | Color del texto resaltado de los mensajes del formulario. |
| `--wui-form-line-bordercolor`                    | Color del borde de las líneas divisorias del formulario. |
| `--wui-form-mobile-textsize`                     | Tamaño del texto del formulario en modo móvil. |
| `--wui-form-mobile-input-height`                 | Altura exterior de los campos de entrada en modo móvil (incluye el borde). |
| `--wui-form-mobile-input-borderradius`           | Radio de borde de los campos de entrada en modo móvil. |
| `--wui-form-mobile-button-textsize`              | Tamaño del texto de los botones de los campos en modo móvil. |
| `--wui-form-mobile-message-textsize`             | Tamaño del texto de los mensajes del formulario en modo móvil. |
| `--wui-form-mobile-smalltextsize`                | Tamaño del texto de los textos y mensajes `.small` en modo móvil. |

> [!NOTE]
> Los botones de la cabecera (`.header`) y del cuerpo (`.body`) toman los colores de `--wui-form-button-*`, unidos (`join` de `WUIButton`) o no: el formulario redefine en esas zonas las variables de color de `WUIButton` (`--wui-button-{default,submit,danger}-*` y `--wui-button-join-*`) con las suyas. Los botones del pie (`.footer`) conservan los colores de `WUIButton`.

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

nav {
	max-width: 400px;
	height: 400px;
}
```

Cabecera HTML:

```html
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/icon/wui-icon-0.17.root.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/icon/wui-icon-0.17.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/form/wui-form-0.18.root.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/form/wui-form-0.18.css">
<script type="text/javascript" src="/libraries/wui-js/main/form/wui-form-0.18.js"></script>
```

Código HTML:

```html
<nav>
	<form name="myForm" class="wui-form my-form">
		<input type="hidden" name="myHidden">
		<div class="header">Cabecera</div>
		<div class="body scroll">
			<fieldset>
				<legend>Conjunto de campos</legend>
				<div class="field lefticon">
					<div class="icon wui-icon text-left-line"></div>
					<label>Texto</label>
					<input type="text" name="text" value="">
				</div>
				<div class="field lefticon">
					<div class="icon wui-icon list-check-line"></div>
					<label>Selector</label>
					<select name="select">
						<option value=""></option>
						<option value="value1">valor 1</option>
						<option value="value2">valor 2</option>
						<option value="value3">valor 3</option>
					</select>
				</div>
				<div class="field lefticon">
					<div class="icon wui-icon calendar-line"></div>
					<label>Fecha</label>
					<input type="date" name="date" value="">
				</div>
				<div class="field lefticon">
					<div class="icon wui-icon time-line"></div>
					<label>Hora</label>
					<input type="time" name="time" value="">
				</div>
				<div class="field lefticon autosize">
					<div class="icon wui-icon text-paragraph-line"></div>
					<label for="wuiTextarea">Área de texto</label>
					<textarea name="textarea"></textarea>
				</div>
				<div class="field lefticon inline noborder">
					<div class="icon wui-icon palette-line"></div>
					<label>Color</label>
					<input type="color" name="color" value="">
				</div>
				<div class="field lefticon noborder">
					<div class="icon wui-icon thermometer-half-line"></div>
					<label>Rango</label>
					<input type="range" name="range" value="">
				</div>
				<div class="field lefticon inline noborder">
					<div class="icon wui-icon check-line"></div>
					<label for="checkbox" class="pointer">Caja de selección</label>
					<input id="checkbox" type="checkbox" name="checkbox" value="1">
				</div>
				<div class="field lefticon">
					<div class="icon wui-icon chat-left-text-line"></div>
					<label>Dato</label>
					<data class="name" name="name" value="dato">dato</data>
				</div>
				<div class="text my-text">
					Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
				</div>
				<div class="message highlight center">
					Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
				</div>
			</fieldset>
		</div>
		<div class="footer">
			<button class="wui-button cancel">cancel</button>
			<button class="wui-button submit">submit</button>
		</div>
	</form>
</nav>
```

> [!NOTE]
> Clases de estilo asignadas al ejecutar `init()`:
> - Elemento principal, según `fieldLayout`: `inline-fields` en `"inline"`, y en `"auto"` solo fuera de móvil. Cada campo invierte el modo con la clase `inline` (en fila) o `stack` (en columna). En fila, el ícono izquierdo y la etiqueta ocupan una columna izquierda de ancho `--wui-form-label-inline-width`, y la entrada de datos se alinea a la derecha: los campos de texto llenan la segunda columna con el estilo de `fieldStyle`, el switch, colorpicker, intensity y los botones conservan su tamaño, y `data` alinea su texto a la derecha. En columna, la etiqueta flota sobre la entrada de datos y, si no cabe, se acorta con puntos suspensivos; en un campo `data` sin borde (clase `noborder` o estilo `line`) salta de línea, y en un campo con switch, colorpicker, intensity, botón o casilla de verificación queda a la izquierda sin flotar, salta de línea y el control se alinea a la derecha. Para cambiar el ancho en un campo, use la llave `labelWidth` de `bodyItems` o redefina la variable en una regla CSS que apunte al campo (por ejemplo, `#myForm .field.name { --wui-form-label-inline-width: 240px; }`). Para que una etiqueta larga no haga crecer la fila, agregue la clase `clamp` al campo (o `clamp-fields` al elemento principal): la etiqueta se limita a `--wui-form-label-inline-lines` líneas (`2` por defecto) y se centra, el texto cortado termina con puntos suspensivos y el texto completo se muestra en el `title` al pasar el cursor sobre la etiqueta.
> - Elemento principal, según `fieldStyle`: `box-fields` o `line-fields` (campo en caja o línea inferior).
>
> No declare estas clases en el HTML: `fieldStyle` siempre agrega su clase (por defecto `box-fields`) y se combinaría con la declarada, y `fieldLayout` agrega o quita `inline-fields`.

> [!TIP]
> Un `<fieldset>` que solo contiene un `<legend>` se comporta como subtítulo: queda con `margin-top: 10px` y su `<legend>` con `top: 0`. Sirve para titular una lista u otro elemento ubicado directo en el `.body` del formulario.

Código JS:

```js
const init = () => {
	const form = new WUIForm({
		selector: ".wui-form.my-form",
		fieldStyle: "line",
		submit: false,
		onScrolling: (top) => { },
		onSubmit: () => { }
	});
	form.init();
}

window.addEventListener("DOMContentLoaded", init);
```

> [!TIP]
> Puede revisar este ejemplo funcional en el enlace: [http://docs.wuijs.dev/pages/docs/home/?id=wuijs-demos-main-form-linestyle&lang=es](http://docs.wuijs.dev/pages/docs/home/?id=wuijs-demos-main-form-linestyle&lang=es).

<a name="wui-form-buildhtml"></a>

## Construcción declarativa con `buildHtml()`

En lugar de escribir a mano el `<fieldset>` con sus campos y el `<div class="footer">` con sus botones, se pueden
declarar mediante las propiedades `bodyItems`/`footerItems` (o los parámetros equivalentes de `buildHtml()`), y el
método construye el HTML correspondiente. `buildHtml()` **solo construye HTML** — no instancia objetos WUI/JS: los
campos de tipo `wui-selectpicker`, `wui-datepicker`, `wui-timepicker`, `wui-colorpicker` y `wui-switch` requieren que,
tras `init()`, se instancien sus clases (`WUISelectpicker`, `WUIDatepicker`, etc.) sobre el HTML ya construido, igual
que en un formulario escrito a mano.

`bodyItems` es un arreglo de conjuntos de campos, cada uno con la forma `{ align, background, items: [...] }`; cada conjunto se traduce en
un `<fieldset>` propio. `align` es opcional: `"center"` agrega la clase `center` al `<fieldset>`, que centra su contenido; cualquier otro valor o sin definir no agrega clase. `background` es opcional: `false` agrega la clase `transparent` al `<fieldset>`, que lo muestra sin fondo. Cada elemento de `items` admite:

| Propiedad  | Tipo             | Descripción |
| ---------- | ---------------- | ----------- |
| type       | `string`         | Tipo de campo. Uno de: `text`, `number`, `date`, `month`, `week`, `time`, `color`, `range`, `checkbox`, `textarea`, `select`, `data`, `wui-selectpicker`, `wui-datepicker`, `wui-timepicker`, `wui-colorpicker`, `wui-switch`, o uno de los tipos estructurales `legend`, `hr`, `div`, `p`, `message` (sin campo de entrada asociado). Por defecto `text`. |
| name       | `string`         | Atributo `name` del control de entrada. |
| value      | `string\|number` | Valor inicial del control. |
| label      | `string\|object` | Si es `string`, crea un `<label>` con ese texto. Si es `object`, crea el `<label>` sin texto (útil con `class`/`data` para integraciones como `WUILanguage`) y admite `for` (id del control a enlazar). |
| leftIcon   | `object`         | `{ class }`. Agrega el ícono a la izquierda del campo (clase `lefticon`). Alias: `icon` (versión `0.16`). |
| rightIcon  | `object`         | `{ class }`. Agrega el ícono a la derecha del campo (clase `righticon`). Si también se define `validate`, se usa este ícono y no se agrega uno vacío. Alias: `iconRight` (versión `0.16`). |
| options    | `array`          | Para `select`/`wui-selectpicker`: arreglo de `{ value, text, selected, class, data }`. |
| id         | `string`         | Id del elemento contenedor. Aplica solo a tipos `wui-*` (el `<div>` envolvente); en tipos nativos se usa `inputId`. |
| inputId    | `string`         | Id del control de entrada real (el `<input>`/`<select>` interno). |
| min/max    | `string\|number` | Límites para `number`, `date`, `month`, `week`, `time`, `range`. |
| mode       | `string`         | `"inline"` o `"stack"`: agrega esa clase al campo, que lo ordena en fila o en columna sin importar `fieldLayout`. |
| labelWidth | `string`         | Ancho de la columna de la etiqueta del campo en fila (por ejemplo, `"240px"`); redefine `--wui-form-label-inline-width` en el campo. Por defecto `"auto"`, que usa el ancho del formulario. |
| align      | `string`         | Alineación del contenido del campo: `"left"` (por defecto), `"center"` o `"right"`. `"center"` y `"right"` agregan esa clase al campo; `"left"` o sin definir no agregan clase. |
| noborder   | `boolean`        | Agrega la clase `noborder` al campo. |
| clamp      | `boolean`        | Agrega la clase `clamp` al campo: limita su etiqueta a `--wui-form-label-inline-lines` líneas (véase `inline`). |
| autosize   | `boolean`        | Para `textarea`: ajusta la altura automáticamente. |
| resize     | `string`         | Para `textarea`: `"none"`, `"vertical"` u `"horizontal"`; agrega la clase `noresize`, `vresize` o `hresize`. |
| hidden     | `boolean`        | Agrega la clase `hidden` al campo, que lo oculta. |
| enabled    | `boolean`        | `false` deshabilita el campo, igual que `setEnabled(name, false)`: agrega el atributo `disabled` al control (o la clase `disabled` a `data`) y la clase `disabled` al ícono izquierdo. Por defecto `true`. |
| validate   | `boolean`        | Agrega la clase `validate` al control y, si no se define `rightIcon`, un ícono vacío a la derecha (clase `righticon`). |
| text       | `string`         | Para los tipos estructurales `legend`, `p`, `message`: contenido de texto. |
| class      | `string`         | Clases CSS agregadas al elemento `.field` (separadas por espacios). En los tipos `wui-*` se aplican además al `<div>` envolvente, y en los tipos estructurales (`legend`, `hr`, `div`, `p`, `message`, que no tienen `.field`) al propio elemento. |
| data       | `object`         | Atributos `data-*` del elemento `.field`. En los tipos `wui-*` se aplican además al `<div>` envolvente.                                                                                                                                            |

`footerItems` es un arreglo plano de descriptores de botón/enlace. Cada elemento admite `type` (`button`, por
defecto, o `link`), `class`, `data`, `text` (`string` o `{ class }` para texto vía `WUILanguage`), `icon: { class }`,
y — solo para `type: "link"` — `href`/`url` y `target`. Un enlace (`type: "link"`) ignora `icon` y admite `text` solo como `string`.

Ejemplo:

```js
const form = new WUIForm({
	selector: ".wui-form.my-form",
	bodyItems: [{
		items: [
			{ name: "nickname", type: "text", class: "my-field", label: "Nickname", leftIcon: { class: "wui-icon person-line" } },
			{ name: "role", type: "wui-selectpicker", label: "Role", options: [
				{ value: "user", text: "User" },
				{ value: "admin", text: "Admin" }
			] }
		]
	}],
	footerItems: [
		{ class: "wui-button cancel", text: "cancel" },
		{ class: "wui-button submit", text: "accept" }
	]
});
form.init();
// tras init(), el <div class="wui-selectpicker"> ya existe en el DOM
new WUISelectpicker({ selector: ".wui-selectpicker" }).init();
```

> [!TIP]
> Puede revisar este ejemplo funcional en el enlace: [http://docs.wuijs.dev/pages/docs/home/?id=wuijs-demos-main-form-buildhtml&lang=es](http://docs.wuijs.dev/pages/docs/home/?id=wuijs-demos-main-form-buildhtml&lang=es).
