> [!IMPORTANT]
> La cuenta de GitHub `@wuiproject` se migró a `@wui-js` para que coincidiera con el nombre de la cuenta de NPM.

[English](https://github.com/wui-js/wuijs-main-lib/blob/main/docs/CHANGELOG-en.md) |
[Español](https://github.com/wui-js/wuijs-main-lib/blob/main/docs/CHANGELOG-es.md)
---

# Registro de Cambios

## [v0.18.1] - 2026-12-06

Características:

1. Se actualizó cargador de recursos `wui.js`.
	- Se agregó la clase WUIIcon `0.17` en la entrada `libraries["0.18.1"]`.
	- Se agregó la clase WUITable `0.16` en la entrada `libraries["0.18.1"]`.
	- Se agregó la clase WUIForm `0.18` en la entrada `libraries["0.18.1"]`.
2. Se actualizó versión clase WUIIcon a `0.17`.
	- Se agregó el ícono `passport-line`.
	- Se agregó el ícono `passport-fill`.
	- Se agregó el ícono `gender-line`.
	- Se agregó el ícono `gender-female-line`.
	- Se agregó el ícono `gender-male-line`.
	- Se agregó el ícono `rings-line`.
	- Se agregó el ícono `rings-fill`.
3. Se actualizó versión clase WUITable a `0.16`.
	- Se corrigió la alineación horizontal de los elementos `wui-icon` en las celdas: con `align` `"center"` o `"right"` (en la tabla, la sección o la columna) el ícono permanecía a la izquierda, porque `text-align` no mueve un elemento de bloque. Se agregaron reglas que aplican márgenes automáticos al `wui-icon` en esos casos.
4. Se actualizó versión clase WUIForm a `0.18`.
	- Se agregó la propiedad `class` a los campos de `buildHtml`, que agrega clases al elemento `.field`.

## [v0.18.0] - 2026-12-05

Características:

1. Se actualizó cargador de recursos `wui.js`.
	- Se agregó la clase WUIIcon `0.16` en la entrada `libraries["0.18.0"]`.
	- Se agregó la clase WUIButtonbar `0.1` en la entrada `libraries["0.18.0"]`.
2. Se agregó la clase WUIButtonbar `0.1`, barra de botones basada en el elemento HTML `<button>`, al estilo de los controles segmentados de macOS/iOS. No depende de otras clases.
	- Construye un elemento `<button>` por cada elemento de la propiedad `buttons`, con las opciones `iconClass`, `iconImage`, `text`, `textClass`, `textData`, `selectable`, `selected`, `enabled`, `hidden`, `onClick` y `onDblClick`. Los botones seleccionables llevan la clase `selectable`, y el seleccionado la clase `selected`.
	- La propiedad `join` (`true` por defecto) dibuja los botones juntos dentro del borde, el fondo y la sombra de la barra, con un separador entre cada par; con `false`, los botones se separan por `--wui-buttonbar-button-margin` y cada uno toma el borde, el radio, el fondo y la sombra de la barra. La propiedad `flat` elimina la sombra.
	- La propiedad `radio` (`true` por defecto) define la selección: excluyente (modo radio), como un control segmentado, o independiente por botón.
	- `onClick(index, selected, options)` y `onDblClick(index, selected, options)` se ejecutan para los botones sin `onClick` u `onDblClick` propio; `selected` es `null` en los botones no seleccionables. El doble clic ejecuta antes los dos clics que lo componen.
	- Métodos `getButton()`, `getSelected()`, `selectButton()`, `enableButton()` y `hiddenButton()`. Un botón oculto se retira del contenedor, de modo que los separadores y la unión de la barra se calculan sólo sobre los botones visibles.
3. Se actualizó versión clase WUIBody a `0.12`.
	- `import()` registra un error en la consola si no existe el elemento de destino, en lugar de fallar al reemplazar su HTML.
	- Los mensajes de depuración de `import()` muestran el `id` del elemento entre comillas simples.
4. Se actualizó versión clase WUIScrolly a `0.10`.
	- La función `rafThrottle()` declarada dentro de `init()` pasó a ser el método privado `#rafThrottle()`.
	- Se aplicaron las propiedades abreviadas de `js-0.2` §9 (`top` y `behavior`).
	- El cálculo de la altura de una sección, repetido en `init()` y `goSection()`, pasó al método privado `#getSectionHeight()`.
5. Se actualizó versión clase WUIIcon a `0.16`.
	- Se agregó el ícono `diagram-tree2-line`.
	- Se agregó el ícono `diagram-tree2-fill`.
	- Se agregó el ícono `diagram-tree3-line`.
	- Se agregó el ícono `diagram-tree3-fill`.
	- Se agregó el ícono `files-line`.
	- Se agregó el ícono `files-fill`.
	- Se agregó el ícono `box-line`.
	- Se agregó el ícono `box-fill`.
	- Se agregó el ícono `shield-exclamation-line`.
	- Se agregó el ícono `shield-exclamation-fill`.
	- Se agregó el ícono `api-fill`.
6. Se actualizó versión clase WUIModal a `0.15`.
	- Se cambió el `z-index` de la clase `priority` de `101` a `1000`.
	- Un modal con `priority` se abre con `z-index` `1001`, sin importar los modales abiertos; antes se apilaba sobre el de mayor `z-index` abierto, como los modales sin prioridad.
	- La función `rafThrottle()` declarada dentro de `init()` pasó a ser el método privado `#rafThrottle()`.
	- `#runTransition()` y `#cancelTransition()` se movieron antes de `#setStyle()`, según el orden canónico de `js-components`.
7. Se actualizó versión clase WUISlider a `0.12`.
	- La función `rafThrottle()` declarada dentro de `init()` pasó a ser el método privado `#rafThrottle()`.
	- Se aplicaron las propiedades abreviadas de `js-0.2` §9 (`slide`).
8. Se actualizó versión clase WUIPaging a `0.14`.
	- Se agregó el método `addPage(options)`, que agrega una página al final con las opciones `target`, `content` y `scroll`, si no existe otra con el mismo `target`, y retorna su índice.
	- La preparación de cada página (clases `selected`, `left` y `right`, y el seguimiento del desplazamiento) pasó al método privado `#preparePage()`, que usan `init()` y `addPage()`.
	- Se agregó el método `removePage(target)`, que retira una página; si es la seleccionada, antes selecciona la anterior (o la siguiente si es la primera), y ajusta el índice actual y el historial.
	- La función `rafThrottle()` declarada dentro de `init()` pasó a ser el método privado `#rafThrottle()`.
9. Se actualizó versión clase WUITabs a `0.9`.
	- Se renombró la propiedad `layout` a `tabsLayout`, con los valores `"topbar"` (por defecto) y `"bottombar"` en lugar de `"top"` y `"bottom"`, que agregan al componente la clase del mismo nombre en vez de `top` o `bottom`. Se agregó un alias de compatibilidad con la versión `0.8` para el nombre anterior y sus valores, incluido el del constructor.
	- Se agregó la propiedad `tabsStyle` (`"join"` por defecto), con los valores `"join"` y `"strip"`, que agrega al componente las clases `join-tabs` o `strip-tabs`. Las esquinas redondeadas se definen con `--wui-tabs-tab-borderradius`. Reemplaza las clases `fill`, `border` y `round`, que se eliminaron.
	- El estilo `"join"` une la pestaña seleccionada al cuerpo. El estilo `"strip"` ubica las pestañas en una barra separada del cuerpo, con un espacio entre ellas, borde transparente salvo en estado hover o seleccionado, y una línea de separación a la derecha de cada pestaña, salvo en la seleccionada, en la anterior a ella y en la última, al estilo de la barra de pestañas de Safari. La barra tiene color de fondo, margen horizontal, el mismo radio de borde que las pestañas y un relleno uniforme igual al margen de pestaña, de modo que las pestañas quedan centradas verticalmente y a la misma distancia de los extremos.
	- Se agregó el método `enableTab()` y el estado deshabilitado de las pestañas (clase `disabled`): una pestaña deshabilitada no responde al clic ni a `select()`.
	- Se agregaron las variables CSS `--wui-tabs-tab-height` (`40px` por defecto) y `--wui-tabs-tab-margin` (`5px` por defecto), alto y margen de las pestañas, que reemplazan los valores fijos.
	- Se agregó la variable CSS `--wui-tabs-tab-borderradius` (`10px` por defecto), que reemplaza el radio fijo de las pestañas. Con la mitad de `--wui-tabs-tab-height` las pestañas quedan redondeadas (antes `20px` fijo en los estilos redondeados).
	- Se agregaron las variables CSS `--wui-tabs-tab-bordercolor-disabled`, `--wui-tabs-tab-bgcolor-disabled`, `--wui-tabs-tab-iconcolor-disabled` y `--wui-tabs-tab-textcolor-disabled`.
	- Se agregaron las variables CSS del estilo `"strip"`: `--wui-tabs-tab-strip-bgcolor`, `--wui-tabs-tab-strip-horizontalmargin`, `--wui-tabs-tab-strip-horizontalgap`, `--wui-tabs-tab-strip-separatorcolor-out`, `--wui-tabs-tab-strip-separatorcolor-over`, `--wui-tabs-tab-strip-separatorcolor-disabled` y `--wui-tabs-tab-strip-separator-verticalmargin`.
10. Se actualizó versión clase WUIMenubar a `0.12`.
	- Se unificaron las propiedades `topOptions`, `mainOptions` y `bottomOptions` en la propiedad `options`. Se agregó un alias de compatibilidad con la versión `0.11` para los nombres anteriores, incluido el del constructor: los botones asignados con `topOptions` o `bottomOptions` reciben `mobile: false` si no lo definen, de modo que mantienen su comportamiento en móvil.
	- Se agregó la opción de botón `position`, con los valores `"top"`, `"center"` (por defecto) y `"bottom"`, que ubica el botón en la parte superior, media o inferior de la barra. Sólo aplica a los botones de primer nivel de `options`.
	- Se agregó la opción de botón `mobile` (`true` por defecto), que define si el botón es visible en modo móvil. Sólo aplica a los botones de primer nivel de `options`. En móvil ya no se ocultan los botones superiores e inferiores: se ven todos los que no tengan `mobile: false`, en orden superior, central e inferior, de izquierda a derecha.
	- Los elementos `.top`, `.main` y `.bottom` de la barra se unificaron en `.main`. Cada botón recibe la clase de su posición (`top`, `center` o `bottom`) y la clase `hidden-mobile` cuando `mobile` es `false`; el CSS los ubica con `order` y márgenes automáticos. Los separadores (`.separation.top` y `.separation.bottom`) se crean dentro de `.main` sólo cuando hay botones a ambos lados.
	- Con `autoSeparation: false` y `centered: false`, el espacio entre los botones superiores y los centrales es de 5px (antes 15px, por el relleno de cada bloque).
	- Se eliminó el alias de compatibilidad con la versión `0.10` (`topButtons`, `mainButtons`, `bottomButtons`, `getButtonOptions`, `selectButton` y `enableButton`).
	- Se renombró la opción de botón `radioMode` a `radio`, con el mismo comportamiento y la misma propiedad que WUIButtonbar.
	- Se renombró la opción de botón `buttons`, que define el submenú, a `options`, con la misma estructura de opciones.
	- Se agregaron los métodos `addOption(option[, parentId])`, que agrega un botón a la barra o al submenú de otro botón (en la barra, la muestra si estaba vacía y crea los separadores que correspondan), y `removeOption(id)`, que retira un botón y su submenú (quita los separadores que sobran y oculta la barra si queda vacía).
	- Se renombró el método privado `#addOption()`, que crea el botón de una opción sin agregarlo, a `#buildButton()`, según `js-components` §7 [8].
	- La creación del botón de una opción en la barra principal (posición, clase `hidden-mobile` y ubicación), repetida en `init()` y `addOption()`, pasó al método privado `#addButton()`, y la de los separadores y la visibilidad de la barra al método privado `#refreshBar()`, que usan `init()`, `addOption()` y `removeOption()`.
	- El submenú se muestra siempre expandido, con el texto de sus botones, en escritorio y móvil.
	- La lista del submenú se alinea arriba en escritorio y móvil; `centered` sólo centra la barra.
	- Las opciones anidadas del submenú se muestran como grupos colapsables con un chevron hacia abajo o hacia arriba (los mismos SVG de WUISelectpicker), en todos los niveles; antes una opción con hijos reemplazaba el contenido del submenú.
	- Se agregó la propiedad `submenuMode` (`"panel"` por defecto, `"inner"`, `"quickpanel"` o `"smallpanel"`) y las variables `--wui-menubar-submenu-opener-openicon-src` y `--wui-menubar-submenu-opener-closeicon-src`.
	- El botón de cierre del submenú muestra una x alineada a la derecha, en escritorio y móvil, con el ícono `close` (el `x-lg-line` de WUIIcon) y la variable `--wui-menubar-closeicon-src`. Se eliminaron los íconos `opener-close` y `mobile-opener-close` y sus variables `--wui-menubar-opener-closeicon-src` y `--wui-menubar-mobile-opener-closeicon-src`.
	- `init()` aplica las clases `centered` y `compacted`, y `#addButton()` la clase `hidden-mobile`, con `classList.toggle()`.
	- Se agregó la propiedad `onOpen`, función que se ejecuta al abrir el submenú y recibe el identificador del botón padre.
	- **Cambio incompatible:** las propiedades `expansive`, `autoClose` y `fixed` se reemplazan por `barMode` (`"collapsed"` por defecto, `"expanded"` o `"autoexpand"`), sin alias. Se eliminan el botón expansor y el encabezado de la barra. El botón de cierre del submenú se muestra siempre y elegir una opción sin hijos cierra el submenú. La barra pegada a los bordes se obtiene con `--wui-menubar-margin` en `0px` (con unidad), que también quita el redondeo de la barra y su borde en los lados que tocan la pantalla. También se elimina la propiedad `hiddenPassiveBorder`, cuyo efecto ahora se deduce de `--wui-menubar-margin: 0px` (el borde de la barra desaparece en los lados que tocan la pantalla).
	- En móvil, el alto del submenú se ajusta al contenido hasta el margen superior; la lista muestra desplazamiento sólo al alcanzarlo.
	- En móvil, el panel del submenú no tiene redondeo inferior: ese borde queda detrás de la barra, y sus esquinas redondeadas dejaban un hueco visible junto a los extremos de la barra.
	- Las variables `--wui-menubar-expander-*` se reemplazan por `--wui-menubar-close-bgcolor` y `--wui-menubar-close-iconcolor`.
	- El botón de cierre del submenú no tiene efecto al pasar el cursor y su ícono usa `--wui-menubar-submenu-button-iconsize`.
	- Se agregó la propiedad `submenuReselect` (`false` por defecto): con `true`, el submenú de un botón de primer nivel con `options` se abre sólo al pulsarlo cuando ya estaba seleccionado; la primera pulsación sólo lo selecciona y ejecuta su `onClick`. No aplica con `submenuMode: "quickpanel"` en escritorio.
	- Se agregaron los valores `"quickpanel"` y `"smallpanel"` de `submenuMode` (clases `quickpanel-submenu` y `smallpanel-submenu`). En escritorio muestran un panel compacto, sin cabecera ni botón de cierre, sobre la barra y alineado con el botón que lo abre, con alto y ancho según su contenido (con tope en el ancho del panel normal) y que se cierra cuando el puntero (mouse) sale del menú. `"quickpanel"` se abre al pasar el puntero (mouse) sobre un botón de primer nivel con `options` y no muestra tooltips en la barra; `"smallpanel"` se abre con clic y muestra el tooltip sólo mientras el panel está cerrado. En móvil se comportan como `"panel"`.
	- Se agregó la opción de botón `separator` (clase `separator`), que dibuja una línea de separación antes del botón, con el color `--wui-menubar-separation-bordercolor`. Aplica en el submenú, en los grupos de `submenuMode: "inner"` y en la barra en escritorio.
	- **Cambio incompatible:** la propiedad `separations` se renombra a `autoSeparation`, sin alias.
	- Las funciones `onClick` y `onSelect` (propiedades y opción de botón `onClick`) reciben `(id, enabled, option)`: `option` es una copia de la opción del botón, sin sus funciones.
	- Con `submenuMode: "quickpanel"`, la barra muestra el tooltip al pasar el puntero sobre un botón sin `options`.
	- Se agregó la variable `--wui-menubar-submenu-button-textsize` (`14px`, el tamaño de las opciones de WUISelectpicker): las opciones del submenú dejan de usar `--wui-menubar-button-textsize`, que queda sólo para la barra.
	- Se agregó la variable `--wui-menubar-mobile-submenu-button-textsize` (`16px`, el tamaño de las opciones de WUISelectpicker en modo móvil): en modo móvil, el texto de las opciones del submenú deja de usar `--wui-menubar-submenu-button-textsize`.
	- En escritorio, el panel compacto de `submenuMode: "quickpanel"` y `"smallpanel"` usa las medidas de las opciones de WUISelectpicker: botones de `30px` de alto, con `1px` de separación entre ellos, `10px` de relleno lateral y `10px` entre el ícono y el texto. El submenú normal y el modo móvil mantienen sus botones de `36px`.
11. Se actualizó versión clase WUIList a `0.14`.
	- Se corrigió un error: al selector de `.overflow` y `.text-overflow` de las celdas le faltaba la coma entre sus dos partes y nunca coincidía, así que el texto largo de una celda no se cortaba con puntos suspensivos y pasaba a dos líneas, sobre todo al abrir la botonera de la fila.
	- Se agregaron las variables `--wui-list-row-leftpadding`, `--wui-list-row-rightpadding`, `--wui-list-row-borderleftinset` y `--wui-list-row-borderrightinset`. El padding se aplica al `strip` antes de la primera columna y después de la última. La sangría deja el borde inferior de la fila a esa distancia de los bordes de la lista. El borde pasó de cada celda a un `::after` del `strip`, y se eliminó la regla que dejaba sin borde la primera celda: una columna vacía de ancho fijo ya no simula el divisor con sangría.
	- Se extrajeron de `print()` los métodos privados `#closeStrips()` (cierre de las filas deslizadas, antes duplicado), `#resolveButtonOption()` (opciones de botón por fila o generales, antes cuatro cadenas de ternarios) y `#getClientX()`.
	- Se corrigió un error: en la segunda página o siguientes, y en listas con filas internas (`innerContent`), cerrar una fila deslizada o pulsar uno de sus botones buscaba la fila con `.row:nth-of-type()` por posición y apuntaba a otra fila o a ninguna (`TypeError`). Cada fila guarda ahora la referencia a su elemento.
	- Se corrigió un error: `enableRow()` y `openInnerRow()` buscaban la fila por posición con `:nth-of-type()`, que falla en las mismas condiciones; ahora la buscan por `data-index`.
	- Los eventos de deslizamiento de cada fila se registraban una vez por botón; ahora se registran una sola vez por fila.
	- Se agregó la opción de fila `hidden` y el método `hiddenRow(index[, hidden])`, que oculta o muestra una fila y su fila interna con la clase `hidden`. Los bordes y los radios de la primera y la última fila, y el separador entre filas, pasaron a las clases `first` y `last`, que el componente asigna a la primera y la última fila visibles en `print()`, `hiddenRow()` y `openInnerRow()`, de modo que las filas ocultas no los reciben.
12. Se actualizó versión clase WUITable a `0.15`.
	- Se separó el tamaño del texto de la tabla en uno para las cabeceras de columna y otro para las celdas de fila: se eliminaron `--wui-table-textsize` y `--wui-table-mobile-textsize`, y se agregaron `--wui-table-column-textsize`, `--wui-table-row-textsize`, `--wui-table-mobile-column-textsize` y `--wui-table-mobile-row-textsize`. `font-size` pasó de `div.wui-table` a las reglas de `th` y `td`, en modo normal y móvil. Los valores por defecto de las filas conservan los anteriores (`12px` en escritorio y `14px` en móvil) y los de las columnas son 1px menores (`11px` y `13px`). Un proyecto que redefinía las variables eliminadas debe usar las nuevas.
13. Se actualizó versión clase WUIForm a `0.17`.
	- Se agregó el método `getComponent(name[, position])`, que retorna el elemento raíz del componente WUI (`wui-selectpicker`, `wui-datepicker`, `wui-timepicker`, `wui-colorpicker`, `wui-avatarpicker`, `wui-switch` o `wui-intensity`) de un campo, o `null` si el campo no tiene componente.
	- Los valores de `fieldStyle` pasan a `"box"` (por defecto) y `"line"`, con las clases `box-fields` y `line-fields`: se eliminaron `"fill"`, `"roundfill"`, `"border"` y `"roundborder"`, y las clases `fill-fields`, `border-fields` y `round-fields`. El relleno, el borde y las esquinas del estilo `"box"` se definen con las variables CSS de los campos (`--wui-form-input-bordercolor-out`, `--wui-form-input-borderradius`).
	- Se renombró la propiedad `fieldMode` a `fieldLayout`. Se agregó un alias de compatibilidad con la versión `0.16` para el nombre anterior, incluido el del constructor.
	- Se agregó la clase `clamp` de campo (`clamp-fields` para todo el formulario) y la variable `--wui-form-label-inline-lines` (`2` por defecto): en un campo en fila la etiqueta se limita a esa cantidad de líneas y se centra, de modo que una etiqueta larga ya no hace crecer el campo. El texto cortado termina con puntos suspensivos y, al pasar el cursor sobre la etiqueta, se muestra completo en su `title`.
	- Un `<fieldset>` que solo contiene un `<legend>` queda con `margin-top: 10px` y su `<legend>` con `top: 0`, lo que permite usarlo como subtítulo antes de una lista u otro elemento ubicado directo en el `.body` del formulario.
	- Se renombraron las variables CSS `--wui-form-small-textsize` y `--wui-form-mobile-small-textsize` a `--wui-form-smalltextsize` y `--wui-form-mobile-smalltextsize`.
	- Se agregó la clase `outertext` del cuerpo (`.body > .outertext`), un texto con borde fuera de los conjuntos de campos, con la opción `center`, y las variables CSS `--wui-form-outertext-borderradius`, `--wui-form-outertext-borderwidth`, `--wui-form-outertext-bordercolor` y `--wui-form-outertext-textcolor`.
	- La función `rafThrottle()` declarada dentro de `init()` pasó a ser el método privado `#rafThrottle()`.
	- Se renombraron las clases de campo `icon-left` e `icon-right` a `lefticon` y `righticon`, y las opciones de ítem `icon` e `iconRight` a `leftIcon` y `rightIcon`. Las opciones conservan un alias de compatibilidad con la versión `0.16`; las clases no.
	- El espacio de `40px` de un campo `righticon` se reserva sólo mientras su ícono derecho está visible (sin la clase `hidden`): un campo con validación ya no lo reserva mientras es válido, y un ícono derecho permanente lo conserva siempre.
	- El label de un campo deja de recibir la clase `fixed` por la sola presencia de un `<data>`: queda flotante sólo mientras el `<data>` es visible (`:has(~ data:not([style*="display: none"]))`). Un campo con un control y un `<data>` que alternan por `style.display` mantiene el label según el control cuando el `<data>` está oculto. `fixed` queda para los campos `date`, `time` y `range`.
	- En un campo `righticon` con la clase `invalid`, el `.opener` (chevron) de `WUISelectpicker`, `WUIDatepicker`, `WUITimepicker` y `WUIColorpicker` se oculta (`visibility: hidden`), para que no quede bajo el ícono de validación; reaparece al retirarse `invalid`.
14. Se actualizó versión clase WUIFormat a `0.9`.
	- Se corrigió un error: `Number.prototype.wuiToString()`, `Date.prototype.wuiLoad()` y `Date.prototype.wuiToString()` completaban con los valores por defecto el objeto `options` recibido, modificando el objeto de quien llama. Ahora trabajan sobre una copia combinada con los valores por defecto.
	- Se corrigió un error: el patrón `yy` de `Date.prototype.wuiToString()` devolvía una cadena vacía; ahora devuelve los dos últimos dígitos del año.
	- Se corrigió un error: los formatos `numeric` y `longtime` de `Date.prototype.wuiToString()` no eliminaban los espacios del patrón (`2026 11 26 09 05 07`); ahora devuelven `20261126090507` y `2026-11-26T09:05:07`, el mismo formato que lee `wuiLoad()`.
	- Se eliminó de `Date.prototype.wuiToString()` una rama para `rfc1123` y `rfc2616` que no se ejecutaba, porque esos formatos retornan antes con `toUTCString()`.
15. Se actualizó versión clase WUIDatepicker a `0.16`.
	- La selección de una opción, repetida en `#printMonths()` y `#printDays()`, pasó al método privado `#selectOption()`.
	- Se corrigió un error: al elegir un mes, el encabezado del período reemplazaba con `innerHTML` sus elementos `.text` y `.icon`, y desde entonces no se actualizaba al navegar ni mostraba el ícono. Ahora sólo se actualiza el texto.
	- Se corrigió un error: al deseleccionar la opción seleccionada, la fecha de navegación quedaba en `null` y `prev()` o `next()` lanzaban un `TypeError`. La fecha de navegación ahora conserva la de la opción.
16. Se actualizó versión clase WUIColorpicker a `0.16`.
	- La función `rafThrottle()` declarada dentro de `init()` pasó a ser el método privado `#rafThrottle()`.
17. Se actualizó versión clase WUIAvatarpicker a `0.4`.
	- Se aplicaron las propiedades abreviadas de `js-0.2` §9 (`width` y `height`).
18. Se actualizó versión clase WUIIntensity a `0.9`.
	- La correspondencia entre valor e intensidad (`none`, `low`, `half` y `high`), escrita tres veces con `switch` en el setter `value` y en el evento `input`, pasó al dato estático privado `#intensities`.
	- Se corrigió un error: `init()` no aplicaba el valor inicial (`value`) al `range` ni a `data-value`; el componente quedaba en `3` y sin `data-value`, también con `enabled: false`.
19. Se actualizó versión clase WUIButton a `0.18`.
	- Se corrigió un error: el ícono con `float-left` o `float-right` es absoluto y no reservaba espacio, de modo que se superponía con el texto del botón. El botón con un ícono visible usa un relleno horizontal de `15px` (antes `clamp()` con `2.5vw`) y reserva el espacio del ícono en su lado (separación del ícono, tamaño del ícono y `5px` entre el ícono y el texto), de modo que crece con su texto. El ícono con `hidden`, y en modo móvil el ícono con `mobile-disabled`, no reservan espacio.
20. Se cambió el orden canónico de las clases: WUISlider, WUIPaging y WUITabs (antes WUIPaging, WUISlider y WUITabs), en `class-order.md`, el README y `package.json`.
	- Se agregó WUIButtonbar después de WUIButton.
21. Se modificó la clase WUISelectpicker `0.16`, sin cambio de versión.
	- En escritorio, las opciones de la caja tienen `1px` de separación entre ellas. El alto máximo de la lista suma esa separación y sigue mostrando 11 opciones. La caja de modo móvil no cambia.
	- Se agregaron las variables `--wui-selectpicker-viewinput-textalign` y `--wui-selectpicker-box-option-textalign` (`left` por defecto), que definen la alineación horizontal del texto del campo de visualización y de las opciones de la caja.

## [v0.17.0] - 2026-11-07

Características:

1. Se actualizó cargador de recursos `wui.js`.
	- Se normalizó el código JS: aplicación de `warn()` y `error()`.
	- Se agregó la carga automática de las hojas de estilo complementarias `wui-codebox-0.3.styles.css` y `wui-markdown-0.3.texts.css`, mediante la propiedad `sheets` de cada entrada de `libraries`.
2. Se actualizó versión clase WUICookie a `0.6`.
	- Se normalizó el código JS: aplicación de `warn()` y `error()`.
	- Se normalizó el código JS: líneas en blanco entre campos estáticos.
	- `set()` retorna `error=` seguido del detalle del error cuando la cookie no se puede escribir (antes retornaba el literal `"error=detail"`).
3. Se actualizó versión clase WUIHead a `0.6`.
	- Se normalizó el código JS: `typeof` con paréntesis.
4. Se actualizó versión clase WUIBody a `0.11`.
	- Se normalizó el código JS: aplicación de `warn()` y `error()`.
	- Se normalizó el código JS: líneas en blanco entre campos estáticos.
	- Se corrigió error: en `import()`, cuando el módulo no tenía archivo JS no se ejecutaba `done` ni se verificaba la carga completa, por lo que `onCompleted` no se disparaba si ese módulo terminaba de cargar al final.
	- Se normalizó el código JS: comparaciones estrictas (`value === null` en los setters de funciones).
5. Se actualizó versión clase WUILanguage a `0.10`.
	- Se normalizó el código JS: aplicación de `warn()` y `error()`.
	- Se normalizó el código JS: líneas en blanco entre campos estáticos.
	- Se normalizó el código JS: comparaciones estrictas (`value === null` en los setters de funciones).
6. Se actualizó versión clase WUIScrolly a `0.9`.
	- Se normalizó el código JS: aplicación de `warn()` y `error()`.
	- Se normalizó el código JS: líneas en blanco entre campos estáticos.
	- Se normalizó el código JS: comparaciones estrictas (`value === null` en los setters de funciones).
7. Se actualizó versión clase WUIIcon a `0.15`.
	- Se normalizó el código JS: aplicación de `warn()` y `error()`.
	- Se agregó el ícono `building-line`.
	- Se agregó el ícono `building-fill`.
	- Se agregó el ícono `gear-wide-alt-fill`.
	- Se agregó el ícono `gear-wide-fill`.
8. Se actualizó versión clase WUIFade a `0.8`.
	- Se normalizó el código JS: líneas en blanco entre campos estáticos.
	- La propiedad estática `defaults` pasa a ser privada (`#defaults`) y se copia con `structuredClone()`. Para cambiar `delay` o `display` se usan las opciones de `in()`/`out()` y de `wuiFadein()`/`wuiFadeout()`.
9. Se actualizó versión clase WUITooltip a `0.7`.
	- Se agregó la variable CSS de tamaño de texto `--wui-tooltip-textsize`, que reemplaza el tamaño fijo.
10. Se actualizó versión clase WUIModal a `0.14`.
	- Se corrigió error: la barra de desplazamiento del cuerpo usaba la variable inexistente `--wui-modal-scroll-bgcolor-out` en lugar de `--wui-modal-body-scroll-bgcolor-out`.
	- Se corrigió error: la condición `@supports (scrollbar-color: auto auto)` era inválida y nunca se cumplía, por lo que `scrollbar-color` no se aplicaba; se reemplazó por `@supports (scrollbar-color: auto)`.
	- Se agregaron variables CSS de tamaño de texto, que reemplazan los tamaños fijos: `--wui-modal-back-textsize`, `--wui-modal-title-textsize`, `--wui-modal-body-textsize`, `--wui-modal-body-text-textsize`, `--wui-modal-message-text-textsize`, `--wui-modal-message-link-textsize`, `--wui-modal-mobile-back-textsize`, `--wui-modal-mobile-body-textsize`, `--wui-modal-mobile-body-text-textsize` y `--wui-modal-mobile-footer-button-textsize`.
	- Se agregaron las variables CSS `--wui-modal-box-filter` y `--wui-modal-mobile-box-filter`, que reemplazan la variable local `--box-filter`.
	- Se renombró la variable CSS `--wui-modal-button-warning-textcolor-mobile` a `--wui-modal-mobile-button-danger-textcolor`, y su valor por defecto cambió de `#f44343` a `#ef4444`.
	- El estilo móvil del botón de peligro del pie aplica a la clase `danger` (antes `warning`).
	- Se agregó la variable CSS `--wui-modal-footer-justify` (`center` por defecto), que define la alineación horizontal de los botones del pie en escritorio.
	- Se reemplazaron los bloques if/else con `classList.add()`/`classList.remove()` de una misma clase por `classList.toggle(clase, condición)`, sin cambio de comportamiento.
	- Se agregó la variable CSS `--wui-modal-footer-horizontalmargin` (`5px` por defecto), margen exterior horizontal del primer y del último botón visible del pie en escritorio. Se eliminó el `padding-left`/`padding-right` redundante del pie en móvil.
	- Se agregó la variable CSS `--wui-modal-box-shadow`, que reemplaza la variable local `--modal-shadow`, en la caja y en las páginas deslizantes.
	- Se renombraron las variables CSS `--wui-modal-button-submit-bgcolor-mobile` y `--wui-modal-button-submit-textcolor-mobile` a `--wui-modal-mobile-button-submit-bgcolor` y `--wui-modal-mobile-button-submit-textcolor`: el indicador `-mobile` va después del componente.
11. Se actualizó versión clase WUIPaging a `0.13`.
	- Se corrigió error: la condición `@supports (scrollbar-color: auto auto)` era inválida y nunca se cumplía, por lo que `scrollbar-color` no se aplicaba; se reemplazó por `@supports (scrollbar-color: auto)`.
	- Se normalizó el código JS: comparaciones estrictas (`value === null` en los setters de funciones).
12. Se actualizó versión clase WUISlider a `0.11`.
	- Se normalizó el código JS: `typeof` con paréntesis.
	- Se normalizó el código JS: comparaciones estrictas (`value === null` en los setters de funciones).
	- Se normalizó el código JS: `#loadHtml()` lee `selector` mediante su getter.
13. Se actualizó versión clase WUITabs a `0.8`.
	- Se corrigió error: la condición `@supports (scrollbar-color: auto auto)` era inválida y nunca se cumplía, por lo que `scrollbar-color` no se aplicaba; se reemplazó por `@supports (scrollbar-color: auto)`.
	- Se agregó la variable CSS de tamaño de texto `--wui-tabs-tab-textsize`, que reemplaza el tamaño fijo.
	- Se reemplazaron los bloques if/else con `classList.add()`/`classList.remove()` de una misma clase por `classList.toggle(clase, condición)`, sin cambio de comportamiento.
	- Se normalizó el código JS: `#loadHtml()` lee `selector` mediante su getter.
14. Se actualizó versión clase WUIMenubar a `0.11`.
	- Se renombraron las propiedades `topButtons`, `mainButtons` y `bottomButtons` a `topOptions`, `mainOptions` y `bottomOptions`.
	- Se renombraron los métodos `getButtonOptions`, `selectButton` y `enableButton` a `getOption`, `selectOption` y `enableOption`.
	- Se agregaron alias de compatibilidad con la versión `0.10` para los nombres anteriores, incluidos los del constructor.
	- Se corrigió error: una opción sin `iconClass` provocaba una excepción al agregar una clase vacía al ícono.
	- Se agregaron variables CSS de tamaño de texto, que reemplazan los tamaños fijos: `--wui-menubar-button-textsize`, `--wui-menubar-tooltip-textsize` y `--wui-menubar-bubble-textsize`.
	- Los valores por defecto de `--wui-menubar-bar-button-iconcolor-selected`, `--wui-menubar-bar-button-textcolor-selected`, `--wui-menubar-submenu-button-iconcolor-selected` y `--wui-menubar-submenu-button-textcolor-selected` cambiaron de `#f6f6fa` a `#fff`.
	- El valor por defecto de `--wui-menubar-bubble-bgcolor` cambió de `#f44343` a `#ef4444`.
	- Se agregaron las variables CSS `--wui-menubar-mobile-bar-borderradius`, `--wui-menubar-mobile-bar-button-borderradius` y `--wui-menubar-mobile-bar-filter` (filtro de fondo), que en móvil reemplazan el radio de la barra de escritorio y el radio fijo `50%` de los botones. La barra móvil usa además `--wui-menubar-mobile-bar-bgcolor-top` como color de fondo.
	- En móvil, el submenú cerrado queda oculto (`visibility: hidden`), para que no asome detrás de la barra cuando esta tiene un radio mayor.
	- Se reemplazaron los bloques if/else con `classList.add()`/`classList.remove()` de una misma clase por `classList.toggle(clase, condición)`, sin cambio de comportamiento.
	- Se agregó la variable CSS `--wui-menubar-shadow`, que reemplaza a `--wui-menubar-shadowcolor`, `--wui-menubar-shadowopacity` y la variable local `--bar-shadow`, en la barra y en el submenú abierto.
	- Se agregaron las variables CSS `--wui-menubar-mobile-bar-height` (`50px`), `--wui-menubar-mobile-bar-button-width` y `--wui-menubar-mobile-bar-button-height` (`36px`), que reemplazan la altura y el tamaño fijos de la barra y los botones en móvil. Se eliminaron `--wui-menubar-mobile-bar-horizpadding` y `--wui-menubar-mobile-bar-vertpadding`: el margen horizontal de la barra es la diferencia entre la altura de la barra y la de los botones. En móvil, la barra mide 50px de alto (antes 51px), su margen horizontal es de 7px por lado (antes 10px) y se eliminó el margen superior de 5px de la fila principal de botones (`.main`).
	- El valor por defecto de `--wui-menubar-mobile-bar-button-borderradius` cambió de `50%` a `9999px`, que dibuja el mismo círculo en botones cuadrados.
	- Los botones de la barra animan el cambio de color de fondo (`background-color .2s`).
	- Se normalizó el código JS: comparaciones estrictas (`value === null` en los setters de funciones).
15. Se agregó clase WUITree versión `0.3`.
	- Graduada desde `wuijs-lab-lib`.
	- Se normalizó el código JS: comparaciones estrictas (`value === null` en los setters de funciones).
16. Se actualizó versión clase WUIList a `0.13`.
	- Se corrigió error: la variable `--wui-list-row-bordercolor-over` no se aplicaba al borde de las filas en estado hover/focus.
	- Se corrigió error: la condición `@supports (scrollbar-color: auto auto)` era inválida y nunca se cumplía, por lo que `scrollbar-color` no se aplicaba; se reemplazó por `@supports (scrollbar-color: auto)`.
	- Se agregaron variables CSS de tamaño de texto, que reemplazan los tamaños fijos: `--wui-list-textsize` y `--wui-list-mobile-textsize`.
	- Se agregó la variable CSS `--wui-list-shadow`, que reemplaza a `--wui-list-shadowcolor` y a la variable local `--row-shadow`.
	- Se agregó la variable CSS `--wui-list-button-bgcolor-danger` (`#ef4444`) y la opción de botón de fila `danger` que la aplica; el color de la acción destructiva de fila queda independiente del estilo `danger` de WUIButton.
	- Se corrigió error: con `buttonsStyle: "stretch"`, los botones de fila sin `bgcolor` quedaban transparentes; ahora usan `--wui-list-button-bgcolor-enabled`, igual que con `"round"`. Con `"round"`, los botones deshabilitados usan `--wui-list-button-bgcolor-disabled` (antes mostraban el color de habilitado).
	- Se reemplazaron los bloques if/else con `classList.add()`/`classList.remove()` de una misma clase por `classList.toggle(clase, condición)`, sin cambio de comportamiento.
	- Se agregó la opción de fila `over` (`true` por defecto). En `false` agrega la clase `non-over` a la fila, que no muestra el estado hover/focus ni el cursor de puntero.
	- Se normalizó el código JS: comparaciones estrictas (`value === null` en los setters de funciones).
17. Se actualizó versión clase WUITable a `0.14`.
	- Se corrigió error: la condición `@supports (scrollbar-color: auto auto)` era inválida y nunca se cumplía, por lo que `scrollbar-color` no se aplicaba; se reemplazó por `@supports (scrollbar-color: auto)`.
	- Se agregaron variables CSS de tamaño de texto, que reemplazan los tamaños fijos: `--wui-table-textsize` y `--wui-table-mobile-textsize`.
	- El valor por defecto de `--wui-table-row-textcolor-selected` cambió de `#f6f6f6` a `#fff`.
	- Se agregó la variable CSS `--wui-table-shadow`, que reemplaza a `--wui-table-shadowcolor` y a la variable local `--table-shadow`.
	- Se reemplazaron los bloques if/else con `classList.add()`/`classList.remove()` de una misma clase por `classList.toggle(clase, condición)`, sin cambio de comportamiento.
	- Se normalizó el código JS: comparaciones estrictas (`value === null` en los setters de funciones).
	- Se renombró el método privado `#darkModeListener()` a `#addColorSchemeObserver()` y su campo de limpieza a `#colorSchemeCleanup`.
	- Se corrigió error: `destroy()` no desconectaba el observador de esquema de color ni quitaba el listener de `prefers-color-scheme`.
18. Se actualizó versión clase WUIForm a `0.16`.
	- Se corrigió error: la condición `@supports (scrollbar-color: auto auto)` era inválida y nunca se cumplía, por lo que `scrollbar-color` no se aplicaba; se reemplazó por `@supports (scrollbar-color: auto)`.
	- Se agregó la propiedad `fieldMode` (`"stack"` por defecto, `"inline"` o `"auto"`), que ordena la etiqueta y la entrada de datos de los campos en columna o en fila; en `"auto"`, en fila y, en móvil, en columna. En `init()` agrega o quita la clase `inline-fields` del elemento principal del formulario, y cada campo invierte el modo con la clase `inline` o `stack`.
	- Se agregó la llave `mode` (`"inline"` o `"stack"`) a los ítems de `bodyItems`, que agrega esa clase al campo.
	- Se agregó la regla CSS `.right` para los elementos `.field`.
	- Se unificó el diseño de los campos en fila: el ícono izquierdo y la etiqueta ocupan una columna izquierda de ancho `--wui-form-label-inline-width` (variable CSS nueva) y la entrada de datos se alinea a la derecha. Se eliminó la variable CSS `--wui-form-label-inline-right`.
	- Se agregó la llave `labelWidth` (`"auto"` por defecto) a los ítems de `bodyItems`, que redefine el ancho de la columna de la etiqueta en el campo.
	- Se agregó la llave `align` (`"left"`, `"center"` o `"right"`) a los ítems de `bodyItems`, que agrega la clase `center` o `right` al campo para alinear su contenido.
	- Se agregaron las llaves `hidden`, `resize`, `enabled` e `iconRight` a los ítems de `bodyItems`, y la llave `align` (`"center"`) a los conjuntos de `bodyItems`, que agrega la clase `center` al `<fieldset>`.
	- Se eliminaron las reglas de la clase opcional `mobile` (`.wui-form.mobile`) y las variables CSS `--wui-form-mobile-field-bordercolor`, `--wui-form-mobile-label-textcolor` y `--wui-form-mobile-input-bgcolor`, que solo usaban esas reglas.
	- Se corrigió error: una etiqueta más ancha que el campo se salía de él. En columna, la etiqueta se acorta con puntos suspensivos dentro del ancho útil del campo; la etiqueta de un campo de datos sin borde (clase `noborder` o estilo `line`) salta de línea y el campo crece en alto. En fila, la etiqueta salta de línea dentro de su columna y la fila crece en alto.
	- Se corrigió error: en columna, un campo con etiqueta y un control compacto (`wui-switch`, `wui-colorpicker`, `wui-intensity`, botón, casilla de verificación) dibujaba el control sobre la etiqueta. Ahora la etiqueta ocupa el ancho disponible a la izquierda, sin flotar, y salta de línea; el control se alinea a la derecha.
	- Se corrigió error: en Firefox se descartaba completa la regla que alinea los campos de fecha y hora, por compartir selector con el pseudoelemento `::-webkit-date-and-time-value`; se separó en dos reglas.
	- Se reorganizaron las reglas CSS por bloques (base, estilos de campo, modos de columna y fila, íconos, componentes), se ordenaron las declaraciones según la especificación y se eliminaron reglas sin efecto: selectores `.request` y `.response`, pseudoelementos `::-ms-*`, el prefijo `:-webkit-autofill` y declaraciones repetidas.
	- Se corrigió error: en el estilo `line`, la animación de la línea inferior al enfocar un campo nunca se ejecutaba, porque la regla `:focus-within::after` estaba antes de la regla `::after` con la misma especificidad.
	- Se corrigió error: en móvil, la altura mínima de los campos excluía la clase inexistente `textarea`; ahora excluye `autosize`, igual que en escritorio.
	- Se corrigió error: en fila, con los estilos `fill` y `roundfill`, un `wui-button` conservaba el ancho mínimo de WUIButton (180px) y tapaba su etiqueta. Ahora se alinea a la derecha con `--wui-form-button-minwidth` y la altura del campo, igual que con `border` y `line`.
	- Se corrigió error: en columna, la etiqueta flotante del primer campo de un formulario sin `legend` quedaba cortada por el borde superior del contenedor con desplazamiento. El primer campo en columna de cada `fieldset` suma un margen superior de 20px para la etiqueta flotante, aunque lo precedan textos o mensajes.
	- Se agregaron variables CSS de tamaño de texto, que reemplazan los tamaños fijos: `--wui-form-textsize`, `--wui-form-button-textsize`, `--wui-form-small-textsize`, `--wui-form-mobile-textsize`, `--wui-form-mobile-button-textsize` y `--wui-form-mobile-small-textsize`.
	- Se agregó la variable CSS `--wui-form-button-smallwidth`: ancho mínimo de los `wui-button` de los campos que solo contienen un ícono.
	- Se agregaron las variables CSS `--wui-form-message-textsize` y `--wui-form-mobile-message-textsize`: tamaño del texto de los mensajes (`.message`), separado del texto del formulario. El texto de los mensajes cambia de 14px a 15px, y en móvil de 15px a 17px.
	- El valor por defecto de `--wui-form-input-bordercolor-invalid` cambió de `#f44343` a `#ef4444`.
	- El valor por defecto de `--wui-form-mobile-textsize` cambió de `15px` a `16px`: Safari en iOS amplía la página al enfocar campos con texto menor a 16px.
	- Se eliminaron las propiedades `headerButtonStyle`, `bodyButtonStyle` y `footerButtonStyle`, la clase CSS `join-buttons` y sus reglas (incluida la clase `ungrouped`): la unión de botones pasó a la propiedad `join` de WUIButton, que asigna quien crea los botones.
	- Se agregaron las variables CSS `--wui-form-button-bordercolor-out`, `--wui-form-button-bordercolor-disabled`, `--wui-form-button-bordercolor-submit-out`, `--wui-form-button-bordercolor-danger-out`, `--wui-form-button-bordercolor-danger-over`, `--wui-form-button-bgcolor-out` y `--wui-form-button-bgcolor-over`: colores de todos los botones de la cabecera y el cuerpo, unidos o no. El formulario redefine con ellas, en esas zonas, las variables de color de WUIButton (`--wui-button-{default,submit,danger}-*` y `--wui-button-join-*`); los botones del pie conservan los colores de WUIButton. Los valores por defecto reproducen el aspecto de WUIButton.
	- Se corrigió error: los campos de texto, `select` y `textarea` tenían un alto fijo de 30px y medían 32px con el borde del campo, mientras que los campos de color, rango, casilla, `data`, los selectores WUI de una línea y los botones dentro de campos medían `--wui-form-input-height` (30px). Ahora ese alto se calcula como `--wui-form-input-height` (en móvil, `--wui-form-mobile-input-height`) menos el borde (`--wui-form-input-borderwidth`), y todos los campos miden la variable. El valor por defecto de `--wui-form-input-height` cambió de `30px` a `32px`, para conservar el alto de los campos de texto.
	- Se corrigió error: el borde de `wui-switch` y `wui-colorpicker` inválidos en campos en fila usaba las variables inexistentes `--wui-switch-bordercolor-invalid` y `--wui-colorpicker-bordercolor-invalid` (se mostraba con el color del texto); ahora usa `--wui-form-input-bordercolor-invalid`, como los demás campos.
	- Se corrigió error: las redefiniciones de `wui-selectpicker`, `wui-datepicker` y `wui-timepicker` dentro de los campos usaban nombres antiguos (`--wui-*-bordercolor` y `--wui-*-viewinput-paddingleft`) y no tenían efecto. Ahora usan `--wui-*-bordercolor-(out|over|disabled)` y `--wui-*-viewinput-leftpadding`: el texto de los tres selectores queda a 10px del borde del campo y, con `icon-left`, alineado con los demás campos (antes, fecha y hora quedaban 10px más a la derecha).
	- Los conjuntos de campos (`fieldset`) se muestran como bloques con fondo `--wui-form-fieldset-bgcolor`, radio `--wui-form-fieldset-borderradius` (variable CSS nueva, `10px`) y relleno de 15px 20px. El `legend` se ubica sobre el bloque, fuera de su fondo. Los conjuntos se separan 10px, o 40px cuando el siguiente tiene `legend`. `--wui-form-fieldset-bgcolor`, que antes solo usaba la clase `mobile`, cambió su valor por defecto de `#fff` a `transparent`.
	- Se agregó la propiedad `fieldsetBackground` (`true` por defecto). En `false`, `init()` agrega la clase `transparent-fieldsets` al elemento principal, que muestra los conjuntos sin fondo. Se agregó la llave `background` a los conjuntos de `bodyItems`: `false` agrega la clase `transparent` al `<fieldset>`.
	- Se agregó la variable CSS `--wui-form-message-shadow`, que reemplaza a `--wui-form-message-shadowcolor` y a la variable local `--message-shadow`; la opacidad por defecto de la sombra cambió de 40% a 20%. Los mensajes se separan 20px (antes 10px) y el último mensaje visible de un conjunto no tiene margen inferior.
	- El valor por defecto de `--wui-form-legend-texttransform` cambió de `uppercase` a `capitalize`, y el de `--wui-form-mobile-input-height` de `34px` a `32px`.
	- Las leyendas, los conjuntos de campos, las entradas de datos y los textos heredan el grosor de fuente (`font-weight: inherit`).
	- Se reemplazaron los bloques if/else con `classList.add()`/`classList.remove()` de una misma clase por `classList.toggle(clase, condición)`, sin cambio de comportamiento.
	- Se corrigió error: dentro de un campo con `icon-left`, el ícono de opción de `wui-selectpicker` (`viewicon`) se superponía al ícono del campo; ahora se ubica después del ícono del campo, con el texto a continuación.
	- Se renombró el método privado `#darkModeListener()` a `#addColorSchemeObserver()` y su campo de limpieza a `#colorSchemeCleanup`.
19. Se actualizó versión clase WUIFormat a `0.8`.
	- Se renombró el método de prototipo `String.wuiValidateNid()` a `String.wuiValidateTin()` (TIN: número de identificación tributaria).
	- Se renombró el método `validateNid()` a `validateTin()`.
	- Se agregaron alias de compatibilidad con la versión `0.7` para los nombres anteriores.
	- Se normalizó el código JS: comparaciones estrictas (`typeof (codeTen) === "string"` y `tld !== undefined` en lugar de `!= null`).
20. Se actualizó versión clase WUISelectpicker a `0.16`.
	- Se corrigió error: la condición `@supports (scrollbar-color: auto auto)` era inválida y nunca se cumplía, por lo que `scrollbar-color` no se aplicaba; se reemplazó por `@supports (scrollbar-color: auto)`.
	- Se corrigió error: la entrada visible no reflejaba los cambios de texto de las opciones del `<select>` (por ejemplo, traducciones de WUILanguage), quedando vacía o en el idioma anterior y haciendo fallar `isValid()`. Un `MutationObserver` sobre el `<select>` actualiza la entrada y se desconecta en `destroy()`.
	- Se corrigió error: las opciones deshabilitadas se podían seleccionar con clic, con las flechas y Enter, y recibían el foco al pasar el cursor. Ahora no responden al clic ni al cursor, y la navegación con flechas las salta.
	- Se corrigió error: `hiddenOption()` se revertía al cerrar el selector, porque `close()` leía el estado oculto de `options` en vez del `<select>`.
	- Se corrigió error: una opción declarada con `hidden: true` volvía a mostrarse al cerrar el selector, porque el `<option>` del `<select>` se creaba sin la propiedad `hidden` que `close()` lee.
	- Se agregó la propiedad `maxOptions` (`11` por defecto), que define el número máximo de opciones visibles en la lista del selector.
	- Se agregó el valor `"auto"` a la propiedad `openDirection`, que ahora es el valor por defecto: al abrir, despliega hacia abajo si cabe completo y, si no, hacia el lado con más espacio, considerando los contenedores con desplazamiento.
	- Se agregaron variables CSS de tamaño de texto, que reemplazan los tamaños fijos: `--wui-selectpicker-viewinput-textsize`, `--wui-selectpicker-box-button-textsize`, `--wui-selectpicker-mobile-viewinput-textsize` y `--wui-selectpicker-mobile-box-button-textsize`.
	- Se agregó la variable CSS `--wui-selectpicker-box-filter`, que reemplaza la variable local `--box-filter`.
	- En modo `hidden`, los botones de la caja usan `--wui-selectpicker-mobile-box-button-textsize` (17px), igual que en móvil y que los demás selectores; antes usaban 15px.
	- El valor por defecto de `--wui-selectpicker-mobile-viewinput-textsize` cambió de `15px` a `16px`, para evitar la ampliación de Safari en iOS al enfocar la entrada.
	- Se reemplazaron los bloques if/else con `classList.add()`/`classList.remove()` de una misma clase por `classList.toggle(clase, condición)`, sin cambio de comportamiento.
	- Se renombraron las variables CSS `--wui-selectpicker-box-button-horizpadding` y `--wui-selectpicker-box-button-vertpadding` a `--wui-selectpicker-box-button-horizontalpadding` y `--wui-selectpicker-box-button-verticalpadding`.
	- Se agregaron las variables CSS `--wui-selectpicker-box-option-textsize` (`14px`) y `--wui-selectpicker-mobile-box-option-textsize` (`16px`), tamaño del texto de las opciones de la caja.
	- La entrada de visualización hereda el grosor de fuente (`font-weight: inherit`).
	- Se renombró el método privado `#darkModeListener()` a `#addColorSchemeObserver()` y su campo de limpieza a `#colorSchemeCleanup`.
21. Se actualizó versión clase WUIDatepicker a `0.15`.
	- Se aplicaron las especificaciones de código: `typeof` con paréntesis, lectura de `selector` mediante su getter y desestructuración de `#htmlElements` en los getters `value`, `min` y `max`.
	- Se agregó el valor `"auto"` a la propiedad `openDirection`, que ahora es el valor por defecto: al abrir, despliega hacia abajo si cabe completo y, si no, hacia el lado con más espacio, considerando los contenedores con desplazamiento.
	- Se agregaron variables CSS de tamaño de texto, que reemplazan los tamaños fijos: `--wui-datepicker-viewinput-textsize`, `--wui-datepicker-box-textsize`, `--wui-datepicker-box-month-textsize`, `--wui-datepicker-box-week-textsize`, `--wui-datepicker-box-day-textsize`, `--wui-datepicker-mobile-viewinput-textsize`, `--wui-datepicker-mobile-box-textsize`, `--wui-datepicker-mobile-box-month-textsize`, `--wui-datepicker-mobile-box-week-textsize` y `--wui-datepicker-mobile-box-day-textsize`.
	- Se agregó la variable CSS `--wui-datepicker-box-filter`, que reemplaza la variable local `--box-filter`.
	- El valor por defecto de `--wui-datepicker-mobile-viewinput-textsize` cambió de `15px` a `16px`, para evitar la ampliación de Safari en iOS al enfocar la entrada.
	- Se reemplazaron los bloques if/else con `classList.add()`/`classList.remove()` de una misma clase por `classList.toggle(clase, condición)`, sin cambio de comportamiento.
	- La entrada de visualización hereda el grosor de fuente (`font-weight: inherit`).
	- Se renombró el método privado `#darkModeListener()` a `#addColorSchemeObserver()` y su campo de limpieza a `#colorSchemeCleanup`.
22. Se actualizó versión clase WUITimepicker a `0.14`.
	- Se corrigió error: la condición `@supports (scrollbar-color: auto auto)` era inválida y nunca se cumplía, por lo que `scrollbar-color` no se aplicaba; se reemplazó por `@supports (scrollbar-color: auto)`.
	- Se agregó el valor `"auto"` a la propiedad `openDirection`, que ahora es el valor por defecto: al abrir, despliega hacia abajo si cabe completo y, si no, hacia el lado con más espacio, considerando los contenedores con desplazamiento.
	- Se agregaron variables CSS de tamaño de texto, que reemplazan los tamaños fijos: `--wui-timepicker-viewinput-textsize`, `--wui-timepicker-box-option-textsize`, `--wui-timepicker-box-button-textsize`, `--wui-timepicker-mobile-viewinput-textsize`, `--wui-timepicker-mobile-box-option-textsize` y `--wui-timepicker-mobile-box-button-textsize`.
	- Se agregó la variable CSS `--wui-timepicker-box-filter`, que reemplaza la variable local `--box-filter`.
	- El valor por defecto de `--wui-timepicker-mobile-viewinput-textsize` cambió de `15px` a `16px`, para evitar la ampliación de Safari en iOS al enfocar la entrada.
	- Se reemplazaron los bloques if/else con `classList.add()`/`classList.remove()` de una misma clase por `classList.toggle(clase, condición)`, sin cambio de comportamiento.
	- La entrada de visualización hereda el grosor de fuente (`font-weight: inherit`).
	- Se normalizó el código JS: comparaciones estrictas (`value === null` en los setters de funciones).
	- Se normalizó el código JS: las clases condicionales se asignan con `classList.toggle()`.
	- Se normalizó el código JS: `#loadHtml()` lee `selector` mediante su getter.
	- Se renombró el método privado `#darkModeListener()` a `#addColorSchemeObserver()` y su campo de limpieza a `#colorSchemeCleanup`.
23. Se actualizó versión clase WUIColorpicker a `0.15`.
	- Se corrigió error: la condición `@supports (scrollbar-color: auto auto)` era inválida y nunca se cumplía, por lo que `scrollbar-color` no se aplicaba; se reemplazó por `@supports (scrollbar-color: auto)`.
	- Se agregó el valor `"auto"` a la propiedad `openDirection`, que ahora es el valor por defecto: al abrir, despliega hacia abajo si cabe completo y, si no, hacia el lado con más espacio, considerando los contenedores con desplazamiento.
	- Se agregaron variables CSS de tamaño de texto, que reemplazan los tamaños fijos: `--wui-colorpicker-box-textsize` y `--wui-colorpicker-mobile-box-textsize`.
	- Se agregó la variable CSS `--wui-colorpicker-box-filter`, que reemplaza la variable local `--box-filter`.
	- Se reemplazaron los bloques if/else con `classList.add()`/`classList.remove()` de una misma clase por `classList.toggle(clase, condición)`, incluidos los bloques del estado `empty` (botón, vista previa y texto) y del cambio de pestaña (`selected`/`hidden`), sin cambio de comportamiento.
	- Se normalizó el código JS: comparaciones estrictas (`value === null` en los setters de funciones).
	- Se normalizó el código JS: las clases condicionales se asignan con `classList.toggle()`.
	- Se renombró el método privado `#darkModeListener()` a `#addColorSchemeObserver()` y su campo de limpieza a `#colorSchemeCleanup`.
24. Se actualizó versión clase WUIAvatarpicker a `0.3`.
	- Se normalizó el código JS: las clases condicionales se asignan con `classList.toggle()`.
25. Se actualizó versión clase WUISwitch a `0.11`.
	- Se normalizó el código JS: comparaciones estrictas (`value === null` en los setters de funciones).
	- Se normalizó el código JS: las clases condicionales se asignan con `classList.toggle()`.
	- Se normalizó el código JS: `#loadHtml()` lee `selector` mediante su getter.
26. Se actualizó versión clase WUIIntensity a `0.8`.
	- Se normalizó el código JS: `typeof` con paréntesis.
	- Se normalizó el código JS: comparaciones estrictas (`value === null` en los setters de funciones).
	- Se normalizó el código JS: las clases condicionales se asignan con `classList.toggle()`.
	- Se normalizó el código JS: `#loadHtml()` lee `selector` mediante su getter.
27. Se actualizó versión clase WUIButton a `0.17`.
	- Se corrigió error: el padding horizontal era fijo (`5px`), porque el valor central de `clamp()` estaba en píxeles y quedaba bajo el mínimo. Ahora escala con el ancho de la pantalla (`2.5vw`) entre un mínimo de `7px` y `--wui-button-default-horizontalpadding`.
	- Se agregaron variables CSS de tamaño de texto, que reemplazan los tamaños fijos: `--wui-button-mobile-default-textsize` y `--wui-button-mobile-submit-textsize`.
	- Se agregó la variable CSS `--wui-button-default-shadow`, que reemplaza la variable local `--button-shadow`.
	- Se renombró la propiedad `warning` a `danger`, y la clase CSS `warning` a `danger`. Se agregó un alias de compatibilidad con la versión `0.16` para la propiedad `warning` (también en el constructor); la clase CSS `warning` ya no se aplica.
	- Se renombraron las variables CSS `--wui-button-warning-*` a `--wui-button-danger-*`, y su valor por defecto cambió de `#f44343` a `#ef4444`.
	- Se agregó la variable CSS `--wui-button-default-borderradius` (`9999px`), que reemplaza la variable local `--button-radius` y dibuja la misma cápsula.
	- Se agregó la propiedad `outlined` (`false` por defecto) y la clase CSS `outlined`: botón de contorno con fondo transparente, y borde, texto e ícono con el color de acento de la variante (`default`, `submit` o `danger`); seleccionado se rellena y deshabilitado conserva los colores de deshabilitado.
	- Se agregó la propiedad `join` (`false` por defecto) y la clase CSS `join`, que reemplazan la clase `join-buttons` de WUIForm: une el botón a los botones `join` visibles contiguos del mismo contenedor. Se elimina la separación entre ellos, el radio y el borde de los lados compartidos, y un separador (`::after` de cada botón `join`, transparente en el último del grupo o si queda solo) divide cada par; en móvil el grupo no salta de línea y los botones se encogen para caber. Los botones `submit` y `danger` con estilo `outlined` toman en reposo el fondo del grupo. Puede cambiarse después de `init()`.
	- Se agregaron las variables CSS `--wui-button-join-bordercolor-out`, `--wui-button-join-bordercolor-disabled`, `--wui-button-join-bordercolor-submit-out`, `--wui-button-join-bordercolor-danger-out`, `--wui-button-join-bordercolor-danger-over`, `--wui-button-join-bgcolor-out`, `--wui-button-join-bgcolor-over`, `--wui-button-join-bgcolor-selected`, `--wui-button-join-bgcolor-disabled`, `--wui-button-join-separatorcolor-out`, `--wui-button-join-separatorcolor-over`, `--wui-button-join-separatorcolor-selected`, `--wui-button-join-separatorcolor-disabled` y `--wui-button-join-separator-verticalmargin` (`5px`), para los botones unidos.
	- Se renombraron las variables CSS `--wui-button-default-horizpadding`, `--wui-button-default-vertpadding`, `--wui-button-icon-float-padding` y `--wui-button-mobile-icon-float-padding` a `--wui-button-default-horizontalpadding`, `--wui-button-default-verticalpadding`, `--wui-button-icon-float-horizontalpadding` y `--wui-button-mobile-icon-float-horizontalpadding`. AgroMapp redefine los nombres anteriores en `settings/wui.css` y `styles/buttons.css` (y `--wui-menubar-mobile-bar-horizpadding`/`vertpadding`): debe actualizarlos al migrar a esta versión.
	- Se normalizó el código JS: comparaciones estrictas (`value === null` en los setters de funciones).
28. Se agregó clase WUICodebox versión `0.3`.
	- Graduada desde `wuijs-lab-lib`.
	- Se corrigió error: crear la instancia sin parámetros (`new WUICodebox()`) lanzaba una excepción.
	- Se renombraron las variables CSS `--wui-codebox-token-*` a `--wui-codebox-code-*`.
29. Se agregó clase WUIMarkdown versión `0.3`.
	- Graduada desde `wuijs-lab-lib`.
	- La variable CSS `--wui-markdown-iframe-textcolor` se aplica como color de texto del `body` de cada `<iframe>` del mismo origen dentro de `.wui-markdown`, al cargarse y al cambiar el esquema de color claro/oscuro. Los `<iframe>` de otro origen se omiten.

## [v0.16.1] - 2026-10-16

Características:

1. Se actualizó cargador de recursos `wui.js`.
	- Se normalizó el uso del cache buster.
2. Se agregó clase WUIHttp versión `0.2`.
	- Graduada desde `wuijs-lab-lib`.
	- La propiedad `token` acepta `null` para eliminar el token.
	- `getUrlContent()` y `response()` aceptan la opción `signal` (`AbortSignal`) para cancelar la petición. En `getUrlContent()` la promesa se rechaza con `"abort"`; en `response()`, con el `AbortError` de `fetch`.
	- Se corrigió error: el valor predeterminado `null` de la propiedad `token` no se asignaba.
	- Se corrigió error: el tipo de contenido de la respuesta `base64` no se deducía cuando la URL incluía parámetros o fragmento.
	- Se corrigió error: `getUrlContent()` enviaba el cuerpo en las peticiones `GET` y `HEAD`.
	- Se corrigió error: `responseJson()` modificaba la opción `responseType` del objeto `options` recibido.
3. Se actualizó versión clase WUILanguage a `0.9`.
	- Se normalizó el uso del cache buster.
4. Se actualizó versión clase WUIList a `0.12`.
	- Se agregó la opción de fila `buttons`, arreglo con las opciones `iconClass`, `bgcolor` y `enabled` por botón, en el mismo orden que la propiedad `buttons`. Estas opciones tienen prioridad sobre las mismas opciones de los botones de fila.
5. Se actualizó versión clase WUITable a `0.13`.
	- Se agregó la opción de fila `selectable`. La propiedad `selectable` tiene prioridad sobre esta opción.
	- `selectRow()`, `selectPageRows()` y `selectAllRows()` no seleccionan filas no seleccionables, y `getSelectedIds()` no las incluye. La deselección no tiene restricciones.
6. Se actualizó versión clase WUIForm a `0.15`.
	- Se renombraron las clases de estilo `fill`, `line`, `border` y `round` del elemento principal del formulario a `fill-fields`, `line-fields`, `border-fields` y `round-fields`. Se eliminó la clase `curve`, equivalente a `round`.
	- Se agregó la propiedad `fieldStyle` (`"fill"` por defecto, `"roundfill"`, `"border"`, `"roundborder"` o `"line"`), que en `init()` agrega al elemento principal del formulario las clases de estilo de campos correspondientes.
	- Se agregaron las propiedades `headerButtonStyle`, `bodyButtonStyle` y `footerButtonStyle` (`"none"` por defecto o `"join"`). Con `"join"`, `init()` agrega la clase `join-buttons` a la cabecera, cuerpo o pie del formulario, que une los botones contiguos de la zona eliminando la separación entre ellos y el radio de las esquinas en contacto.
	- Se corrigió error: `getText()` y `setText()` siempre retornaban `null` (regresión desde la versión `0.10`).
	- Se corrigió error: `getFormData()` lanzaba una excepción cuando el componente no contenía un elemento `<form>`.
	- Se corrigió error: `reset()` podía asociar un campo o etiqueta incorrectos por precedencia de operadores.
	- `setType()`, `setValue()` y `setEnabled()` pasan de propiedades de función flecha a métodos de clase.
	- La carga de elementos HTML se realiza una sola vez en el constructor; el setter `selector` e `init()` ya no la repiten.
	- Se eliminaron los prefijos `-webkit-` de las propiedades `mask-image`, `mask-position` y `mask-repeat`.
7. Se agregó clase WUIAvatarpicker versión `0.2`.
	- Graduada desde `wuijs-lab-lib`.
	- Se implementó la propiedad `size`, que define el tamaño del área de previsualización, la máscara circular y el menú.
	- Se agregó la variable CSS `--wui-avatarpicker-preview-size`.
	- Se agregó el método `destroy()`.
	- Se corrigió error: el menú se duplicaba cuando ya existía en el marcado HTML.
	- Se corrigió error: la propiedad `minImageSize` no se aplicaba en la validación del tamaño de la imagen.
	- Se corrigió error: el control de escala no se habilitaba ni deshabilitaba.
	- Se corrigió error: la imagen vacía mostraba el ícono de imagen rota.
	- Se corrigió error: el control de escala no volvía a su valor medio al limpiar.
	- Se corrigió error: el escalado comparaba el ancho de la imagen con el alto del área de previsualización.
	- Se corrigió error: los archivos que superaban `maxFileSize` se leían igualmente.
	- Se corrigió error: la imagen se podía arrastrar con el componente deshabilitado.
	- Se corrigió error: la propiedad `name` no se aplicaba después de `init()`.
	- Se corrigió error: los parámetros de encuadre (`params`) de una imagen anterior se aplicaban al importar un nuevo archivo.

## [v0.16.0] - 2026-10-04

Características:

1. Se actualizó cargador de recursos `wui.js`.
2. Se actualizó versión clase WUIIcon a `0.14`.
	- Se agregó la clase CSS `opacity-0` que asigna opacidad de 0%.
	- Se agregó la clase CSS `opacity-25` que asigna opacidad de 25%.
	- Se agregó la clase CSS `opacity-50` que asigna opacidad de 50%.
	- Se agregó la clase CSS `opacity-75` que asigna opacidad de 75%.
	- Se agregó el ícono `page-line`.
	- Se agregó el ícono `page-fill`.
	- Se agregó el ícono `pages-line`.
	- Se agregó el ícono `pages-fill`.
	- Se agregó el ícono `page-check-line`.
	- Se agregó el ícono `page-check-fill`.
	- Se agregó el ícono `pages-check-line`.
	- Se agregó el ícono `pages-check-fill`.
3. Se actualizó versión clase WUIFade a `0.7`.
	- Las transiciones de entrada y salida se reimplementaron con `transition` de CSS sobre `opacity` en reemplazo de `requestAnimationFrame()`. La propiedad `transition` se aplica en línea durante el efecto y luego se restaura su valor previo.
	- Un efecto ejecutado mientras otro está en curso sobre el mismo elemento interrumpe al anterior y continúa desde la opacidad actual. El `callback` del efecto interrumpido no se ejecuta.
	- Se corrigió error: un `wuiFadeout()` ejecutado durante un `wuiFadein()` dejaba el elemento visible, porque ambos bucles de animación competían por la opacidad.
4. Se actualizó versión clase WUIModal a `0.13`.
	- Se agregó la propiedad `mode` de tipo lista con los valores `message`, `page`, `smallpage` y `slidepage`, valor por defecto `page`, para asignar el modo de visualización que antes se realizaba directamente con clases CSS.
	- Se agregó la propiedad `overlay` booleana, valor por defecto `true`, para desactivar el overlay de fondo.
	- Se agregó la propiedad `priority` booleana, valor por defecto `false`, para dar prioridad de apilamiento (`z-index`) al modal.
	- Se agregó la propiedad `slidePosition` de tipo lista con los valores `left` y `right`, valor por defecto `right`, para definir el lado de apertura y cierre cuando la propiedad `mode` es `slidepage`.
	- Se renombró la propiedad `openDelay` a `transitionDelay` y su valor por defecto cambió de `200` a `300`.
	- Se agregó la variable CSS `--wui-modal-transition-delay`.
	- Se agregó la variable CSS `--wui-modal-slidepage-box-width`.
	- Se agregó la variable CSS `--wui-modal-box-borderwidth`.
	- Se agregó la variable CSS `--wui-modal-box-bordercolor`.
	- Las animaciones de apertura, maximización y cierre se reimplementaron con `transition` de CSS sobre `transform` y `opacity` en reemplazo de `requestAnimationFrame()`, evitando el recálculo de layout en cada cuadro. Se respeta la preferencia `prefers-reduced-motion`.
	- Cuando la propiedad `mode` es `slidepage` y `overlay` es `false`, el elemento contenedor se ajusta a la caja del modal y concentra el margen, la sombra y el desplazamiento, permitiendo interactuar con la página de fondo.
	- Se corrigió error: en modo `slidepage` el elemento contenedor se recortaba con el margen superior e inferior, dejando franjas sin overlay.
	- Se corrigió error: en modo `smallpage` en móvil, arrastrar hacia arriba la `topbar` de la cabecera ejecutaba `maximize()` (y `onMaximize`) pero la caja no se maximizaba, ya que la regla de maximizado excluía la clase `small`. Ahora la caja se posiciona con un `top` numérico, por lo que se anima igual que en modo `page`.
	- Se corrigió error: en móvil, el `backdrop-filter` de la caja la convertía en el bloque contenedor de sus descendientes `position: fixed`, por lo que el overlay y la caja de un `WUISelectpicker`, `WUIDatepicker`, `WUITimepicker` o `WUIColorpicker` dentro de un modal se abrían atrapados en la caja del modal en vez de a pantalla completa. Se desactiva el desenfoque de fondo de la caja en móvil.
	- Se eliminaron 4 declaraciones CSS sin efecto (repetían valores ya aplicados por una regla menos específica), se reubicaron 2 reglas según la estructura de `docs/specs/code-css.md` y se corrigió la indentación de 1 declaración.
5. Se actualizó versión clase WUIPaging a `0.12`.
	- El desplazamiento de páginas se reimplementó con `transition` de CSS sobre `transform` en reemplazo de `left`, evitando el recálculo de layout en cada cuadro. La página seleccionada queda con `transform: none` para no alterar el posicionamiento de elementos `position: fixed` en su interior. Se respeta la preferencia `prefers-reduced-motion`.
	- El fin del cambio de página se detecta con el evento `transitionend` en reemplazo de un `setTimeout()` calculado desde la variable CSS `--wui-paging-page-transition-time`.
	- Se agregó la clase CSS `static` para cambios de página sin animación (`select()` con `instant` en `true`).
	- Se corrigió error: al ejecutar `select()` durante una transición en curso, la finalización atrasada de la transición anterior asignaba la clase `left`/`right` a la página recién seleccionada, dejándola fuera de la vista. Ahora la transición en curso se completa antes de iniciar la nueva.
	- Se corrigió error: `back()` retrocedía siempre a la primera página cuando el índice del historial era mayor que `0`, porque `getTarget()` retornaba un identificador vacío para esos índices.
	- `onSelect` y `onChange` reciben siempre el identificador (`data-target`) de la página seleccionada, aunque `select()` se ejecute con un índice numérico. Así se corrige el error en `back()`, que entregaba el índice en lugar del identificador.
	- `back()` ejecuta `onBack` al finalizar la transición en lugar de usar un `setTimeout()` independiente.
	- El elemento HTML se localiza al construir el objeto (`#loadHtml()`), según la especificación de estructura de clase. Asignar `selector` después de la construcción ya no relocaliza el elemento.
	- Se corrigió el orden de 2 declaraciones CSS.
6. Se actualizó versión clase WUISlider a `0.10`.
	- Se agregó la propiedad `transitionDelay` numérica, valor por defecto `200`, en reemplazo de la duración fija de la animación.
	- Se agregó la variable CSS `--wui-slider-transition-delay`.
	- La animación de desplazamiento entre diapositivas se reimplementó con `transition` de CSS sobre `transform` en reemplazo de `requestAnimationFrame()` sobre `left`, evitando el recálculo de layout en cada cuadro. Se respeta la preferencia `prefers-reduced-motion`.
	- `prev()` y `next()` se ignoran mientras hay una transición en curso; `go()` cancela la transición en curso antes de posicionar.
	- La creación de los indicadores de paginación se trasladó de `init()` al constructor.
	- Se eliminaron reglas CSS redundantes de la clase `image`.
	- Se corrigió error: la dirección de arrastre no se reiniciaba al soltar, por lo que un clic posterior sin arrastre podía desplazar el slider.
	- La diapositiva activa queda con `transform: none` para no alterar el posicionamiento de elementos `position: fixed` en su interior.
7. Se actualizó versión clase WUIList a `0.11`.
	- La clase `under` de la botonera se asigna al finalizar la transición del desplazamiento de la fila (evento `transitionend`) en lugar de un `setTimeout()` fijo de 400 ms.
	- La supresión del clic posterior a un arrastre se desacopló del temporizador: la dirección de arrastre se reinicia al iniciar un nuevo arrastre o al procesar el clic.
	- Se respeta la preferencia `prefers-reduced-motion`.
	- Se eliminaron 1 regla y 1 declaración CSS sin efecto (el elemento `.strip` no tiene borde), 1 regla que repetía los valores de otra y 2 selectores de elementos que el componente no genera (`.footer` y `.message`).
	- Se corrigió el orden de declaraciones CSS en 5 reglas y se reubicó 1 regla según la estructura de `docs/specs/code-css.md`.
8. Se actualizó versión clase WUITable a `0.12`.
	- Se agregó el método `selectPageRows(page, selected)`, para seleccionar o deseleccionar todas las filas de una página.
	- Se agregó el método `selectAllRows(selected)`, para seleccionar o deseleccionar todas las filas del data.
	- Se corrigió error: `selectRow()` y `enableRow()` ubicaban la fila por su posición en `<tbody>` (`nth-of-type`) usando el índice global, por lo que con paginación activa, en cualquier página distinta de la primera no actualizaban la fila o actualizaban otra. Ahora la fila se ubica por su atributo `data-index`.
9. Se actualizó versión clase WUIForm a `0.14`.
	- Se agregó soporte de estilo para la barra `<progress>` indeterminada (sin atributo `value`), que mantenía el estilo nativo del navegador: los estilos base ahora aplican a todo elemento `progress`, y la barra indeterminada muestra un degradado animado construido con las variables CSS `--wui-form-progress-bgcolor` y `--wui-form-progress-valuecolor`. Se respeta la preferencia `prefers-reduced-motion`.
10. Se actualizó versión clase WUIFormat a `0.7`.
	- Se renombró la propiedad `locales` a `locale`.
11. Se actualizó versión clase WUISelectpicker a `0.15`.
	- Se agregó la variable CSS `--wui-selectpicker-box-option-iconopacity-out`.
	- Se agregó la variable CSS `--wui-selectpicker-box-option-iconopacity-over`.
	- Se agregó la variable CSS `--wui-selectpicker-box-option-iconopacity-selected`.
	- Se agregó la variable CSS `--wui-selectpicker-box-option-iconopacity-disabled`.
	- Se agregó la propiedad `onStartOpen` de tipo función, valor por defecto `null`, que se ejecuta cuando el selector comienza a abrirse. Si retorna exactamente `false`, se cancela la apertura.
	- Se agregó la propiedad `hidden` booleana, valor por defecto `false`, a la definición de **Opciones de Menú**, para ocultar una opción de la lista. La opción se mantiene oculta al cerrar el selector.
	- Se agregó el método `hiddenOption(index, hidden)`, para ocultar o mostrar una opción de la lista según su posición.
	- Se agregó la propiedad `enabled` booleana, valor por defecto `true`, a la definición de **Opciones de Menú**, para deshabilitar una opción de la lista.
	- Se agregó el método `enabledOption(index, enabled)`, para habilitar o deshabilitar una opción de la lista según su posición.
	- Se corrigió error: los botones `cancel`/`accept` del footer se creaban sin `type="button"`, así que por default HTML
	  actuaban como `type="submit"`. Dentro de un `<form>` ancestro (ej. el formulario de un modal de filtro), un click en
	  cualquiera de los dos disparaba el submit nativo de ese formulario en vez de solo cerrar/aceptar el picker.
	- Se corrigió el orden de las declaraciones CSS en el bloque de ocultamiento forzado por ancho móvil, que no respetaba
	  las reglas de `docs/specs/code-css.md`.
	- Se eliminaron 2 reglas CSS sin efecto (duplicaban el `display: block` ya aplicado por una regla menos específica).
	- En modo móvil, el overlay oculto mantiene `display: block` con opacidad `0`, igual que en `WUIDatepicker`, `WUITimepicker` y `WUIColorpicker`, por lo que su apertura y cierre se realizan con transición de opacidad.
	- Se eliminaron 2 reglas, 1 selector y 4 declaraciones CSS sin efecto, y en el modo `hidden` y en móvil la regla base de `.box` se ubicó antes que su variante `.hidden`.
12. Se actualizó versión clase WUIDatepicker a `0.14`.
	- Se renombró la propiedad `locales` a `locale`.
	- Se corrigió error: mismo error y mismo fix que WUISelectpicker (`cancel`/`accept` del footer).
	- Se eliminó la clase `extended`, pensada para aumentar el alto de la caja en meses que ocupan 6 semanas. Nunca se
	  implementó en CSS (el alto quedaba fijo) y se dejaba sin ningún efecto visual; la lógica que genera la sexta semana
	  de días se mantiene intacta.
	- Se corrigió el orden de 2 declaraciones CSS y se eliminaron 3 reglas sin efecto (repetían valores ya aplicados por
	  una regla menos específica).
	- Se corrigió error: el ajuste de tipografía de los inputs en móvil usaba el selector `> input[type="text"]`, que no coincidía con ningún elemento (los inputs están dentro de `.inputs`).
	- Se eliminaron 3 reglas y 1 selector CSS sin efecto, se eliminaron los prefijos `-webkit-mask-*` (las propiedades estándar ya estaban declaradas) y en el modo `hidden` y en móvil la regla base de `.box` se ubicó antes que su variante `.hidden`.
13. Se actualizó versión clase WUITimepicker a `0.13`.
	- Se corrigió error: mismo error y mismo fix que WUISelectpicker (`cancel`/`accept` del footer).
	- Se corrigió error: el selector `> input[type="text"]` del ajuste de tamaño en modo móvil no coincidía con ningún
	  elemento (el input real está anidado dentro de `.inputs`), así que el ajuste de tipografía nunca se aplicaba.
	- Se eliminaron 3 reglas CSS sin efecto (repetían valores ya aplicados por una regla menos específica).
	- Se eliminaron 1 regla, 1 selector y 2 declaraciones CSS sin efecto, los prefijos `-webkit-mask-*` (las propiedades estándar ya estaban declaradas) y `-webkit-overflow-scrolling` (sin efecto desde iOS 13), y en el modo `hidden` y en móvil la regla base de `.box` se ubicó antes que su variante `.hidden`.
14. Se actualizó versión clase WUIColorpicker a `0.14`.
	- Se corrigió error: mismo error y mismo fix que WUISelectpicker (`cancel`/`accept` del footer), y además el botón `.button` (el
	  disparador que abre el picker) tenía el mismo problema.
	- Se corrigió error: la regla de estado `disabled` apuntaba al elemento contenedor en vez de al botón, por lo que no
	  tenía ningún efecto visual.
	- Se corrigió el orden de 2 declaraciones CSS, se eliminó 1 regla sin efecto y se reagrupó la regla `.list.hidden`
	  junto a sus reglas hermanas.
	- Se eliminaron 4 reglas, 1 selector y 1 declaración CSS sin efecto, y en el modo `hidden` y en móvil la regla base de `.box` se ubicó antes que su variante `.hidden`.
15. Se actualizó versión clase WUIButton a `0.16`.
	- El padding horizontal se calcula con `clamp(min(5px, var(--wui-button-default-horizpadding)), 5%, var(--wui-button-default-horizpadding))`: se reduce en contenedores angostos (el porcentaje se calcula sobre el ancho del elemento contenedor) hasta un mínimo de `5px`, y la variable CSS `--wui-button-default-horizpadding` pasa a definir el máximo. Si la variable es menor a `5px`, se respeta su valor.
	- Se eliminó 1 declaración CSS redundante (`border-radius` en `.submit`) y se corrigió el orden de 1 declaración.

## [v0.15.0] - 2026-09-27

Características:

1. Se actualizó cargador de recursos `wui.js`.
2. Se actualizó versión clase WUIBody a `0.10`.
	- Se renombró el método `importSections()` a `compose()`, junto a su parámetro `sections` y la clave `sections` de sus descriptores, ahora `fragments`. El concepto de "sección" pasa a denominarse "fragmento" para evitar la colisión con la etiqueta HTML `<section>`, que es solo una de las etiquetas contenedoras posibles. El verbo `compose` distingue esta operación declarativa del método `import()`, que opera sobre un único elemento ya existente.
	- Se agregaron los sufijos `header` y `footer` como sufijos válidos del modo automático (`auto=true`) para ids de fragmentos en el método `compose()`.
	- Se corrigió error: en el método `compose()`.
3. Se actualizó versión clase WUILanguage a `0.8`.
	- Se corrigió error: `load()` asignaba `responseType` a `"json"` en modo `json` mientras `onload` lee `responseText`, combinación que la especificación de XHR prohíbe: toda carga de idioma lanzaba `InvalidStateError` y la página quedaba detenida. Basta con la sobreescritura del tipo mime.
	- Se corrigió error: `load()` fusionaba los sets de idioma con un `Object.assign` superficial de dos niveles, lo que permitía que un set que solo parchea algunas claves finales (p. ej. un archivo de overlay `-custom`) borrara claves hermanas anidadas bajo el mismo objeto. La fusión ahora es recursiva.
	- Se agregó la propiedad `fixedDictionary` que define un diccionario de términos cuyas llaves son reemplazadas por su valor en los textos de todos los idiomas cargados.
	- Se agregó la propiedad `langDictionary` que define un diccionario de términos por idioma cuyas llaves son reemplazadas por su valor solo en los textos del idioma correspondiente.
	- Se agregó el método privado `#translate()` que aplica el reemplazo de los términos de ambos diccionarios durante la carga de los archivos de idioma. Esto permite emplear el modo `json` en lugar del modo `js` cuando se requieren inserciones de valores en los textos.
4. Se actualizó versión clase WUIScrolly a `0.8`.
	- Se renombró la función interna `debounce()` a `rafThrottle()`, nombre que refleja su comportamiento real (limita la tasa de ejecución mediante `requestAnimationFrame`, no espera inactividad como un debounce clásico).
5. Se actualizó versión clase WUIIcon a `0.13`.
	- Se agregó el ícono `database-line`.
	- Se agregó el ícono `database-fill`.
	- Se agregó el ícono `database-add-line`.
	- Se agregó el ícono `database-add-fill`.
	- Se agregó el ícono `database-dash-line`.
	- Se agregó el ícono `database-dash-fill`.
	- Se agregó el ícono `database-check-line`.
	- Se agregó el ícono `database-check-fill`.
	- Se agregó el ícono `database-down-line`.
	- Se agregó el ícono `database-down-fill`.
	- Se agregó el ícono `database-up-line`.
	- Se agregó el ícono `database-up-fill`.
6. Se actualizó versión clase WUIFade a `0.6`.
	- Se reemplazó el ciclo de animación de `wuiFadein()`/`wuiFadeout()`, basado en `setInterval` con pasos fijos, por uno basado en `requestAnimationFrame` con interpolación según el tiempo transcurrido.
7. Se actualizó versión clase WUIModal a `0.12`.
	- Se reemplazaron los tres ciclos de animación (apertura, cierre y maximización), basados en `setInterval` con pasos fijos, por ciclos basados en `requestAnimationFrame` según el tiempo transcurrido, conservando la curva de easing existente.
	- Se renombró la función interna `debounce()` a `rafThrottle()`, nombre que refleja su comportamiento real (limita la tasa de ejecución mediante `requestAnimationFrame`, no espera inactividad como un debounce clásico).
8. Se actualizó versión clase WUIPaging a `0.11`.
	- Se renombró la función interna `debounce()` a `rafThrottle()`, nombre que refleja su comportamiento real (limita la tasa de ejecución mediante `requestAnimationFrame`, no espera inactividad como un debounce clásico).
9. Se actualizó versión clase WUISlider a `0.9`.
	- Se reemplazó el ciclo de animación de `prev()`/`next()`, basado en `setInterval` con pasos fijos, por uno basado en `requestAnimationFrame` según el tiempo transcurrido.
	- Se renombró la función interna `debounce()` a `rafThrottle()`, nombre que refleja su comportamiento real (limita la tasa de ejecución mediante `requestAnimationFrame`, no espera inactividad como un debounce clásico).
10. Se actualizó versión clase WUIList a `0.10`.
	- Se mejoró la visualización de los botones en modo `stretch` cuando el strip de la fila está cerrado.
11. Se actualizó versión clase WUITable a `0.11`.
	- Se agregó el método `getSelectedIds()`.
	- Se agregó soporte para compatibilidad con `.wui-icon`.
	- Se corrigió error: la fila no se seleccionaba cuando `selectable` era `true` si la propiedad `onSelect` no era función.
	- Se corrigió error: no se respetaba el ancho asignado a una columna cuando la tabla es `resizable`.
12. Se actualizó versión clase WUIForm a `0.13`.
	- Se renombró la función interna `debounce()` a `rafThrottle()`, nombre que refleja su comportamiento real (limita la tasa de ejecución mediante `requestAnimationFrame`, no espera inactividad como un debounce clásico).
	- Se agregó soporte de construcción declarativa del HTML: propiedades `bodyItems`/`footerItems` y método `buildHtml()`.
13. Se actualizó versión clase WUIFormat a `0.6`.
	- Se corrigió error: `Number.prototype.wuiToSizeString()` mostraba la unidad `TB` para tamaños en el rango de gigabytes. Ahora usa `B`, `KB`, `MB`, `GB` y `TB` según corresponda.
	- Se corrigió error: `Number.prototype.wuiToSizeString()` anulaba las opciones `prefix`/`sufix`, que `wuiToString()` no lee, en vez de `numberPrefix`/`numberSufix`, por lo que un prefijo o sufijo numérico por defecto aparecía en los tamaños.
14. Se actualizó versión clase WUIDatepicker a `0.13`.
	- Se corrigió error: con la propiedad `value` en blanco, los campos visibles de año/mes/día mostraban la fecha actual aunque no hubiera ninguna fecha seleccionada. `#refreshView()` pintaba esos campos a partir de `#targetDate` (la fecha ancla usada para la navegación del calendario, que cae en hoy cuando no hay `value`), sin distinguir esa ancla de un valor realmente elegido.
15. Se actualizó versión clase WUIColorpicker a `0.13`.
	- Se renombró la función interna `debounce()` a `rafThrottle()`, nombre que refleja su comportamiento real (limita la tasa de ejecución mediante `requestAnimationFrame`, no espera inactividad como un debounce clásico).
16. Se actualizó versión clase WUIButton a `0.15`.
	- Se agregó el método `blur()`.

## [v0.14.1] - 2026-09-08

Características:

1. Se agregó el script `prepare` a `package.json` para que una instalación vía tag de git (`npm install github:wui-js/wuijs-main-lib#vX.Y.Z`) produzca la misma estructura de archivos aplanada que una instalación desde el registro de npm.
2. Se actualizó cargador de recursos `wui.js`.
3. Se actualizó versión clase WUIBody a `0.9`.
	- Se agregaron los sufijos `button` y `script` como sufijos válidos del modo automático (`auto=true`) para ids de secciones en el método `importSections()`.
	- Se corrigió error en el método `prepare()`.
4. Se actualizó versión clase WUIIcon a `0.12`.
	- Se agregó el ícono `stripe-fill`.
	- Se agregó el ícono `stripe-color`.
	- Se agregó el ícono `paypal-fill`.
	- Se agregó el ícono `paypal-color`.

## [v0.14.0] - 2026-09-04

Características:

1. Se actualizó cargador de recursos `wui.js`.
2. Se actualizó versión clase WUIHead a `0.5`.
	- Se agregó el método `addLink()`.
	- Se agregó el método `addScript()`.
	- Se agregó el método `addCss()`.
	- Se agregó el método `addJs()`.
	- Se agregó el método `addResources()`.
3. Se actualizó versión clase WUIBody a `0.8`.
	- Se agregó el sufijo `fieldset` como sufijo válido del modo automático (`auto=true`) para ids de secciones en el método `importSections()`.
4. Se actualizó versión clase WUILanguage a `0.7`.
	- Se agregaron los elementos de carga HTML `<ol>`, `<strong>`, `<b>` y `<select>`.
5. Se actualizó versión clase WUIIcon a `0.11`.
	- Se agregó el ícono `credit-card-line`.
	- Se agregó el ícono `credit-card-fill`.
	- Se agregó el ícono `crown-line`.
	- Se agregó el ícono `crown-fill`.
	- Se agregó el ícono `hourglass-empty-line`.
	- Se agregó el ícono `hourglass-bottom-line`.
	- Se agregó el ícono `hourglass-middle-line`.
	- Se agregó el ícono `hourglass-top-line`.
	- Se agregó el ícono `arrow-circle-clockwise-line`.
	- Se agregó el ícono `arrow-circle-counterclockwise-line`.
	- Se agregó el ícono `arrow-circle-dual-clockwise-line`.
	- Se agregó el ícono `arrow-circle-dual-counterclockwise-line`.
	- Se agregó el ícono `calendar-check-line`.
	- Se agregó el ícono `calendar-check-fill`.
	- Se agregó el ícono `calendar-plus-line`.
	- Se agregó el ícono `calendar-plus-fill`.
	- Se agregó el ícono `calendar-dash-line`.
	- Se agregó el ícono `calendar-dash-fill`.
	- Se agregó el ícono `calendar-x-line`.
	- Se agregó el ícono `calendar-x-fill`.
	- Se renombró el ícono `cash-alt-fill` a `cash-alt-fill`.
6. Se actualizó versión clase WUIModal a `0.11`.
	- Se corrigió error en las reglas CSS para botones del footer en modo móvil.
7. Se actualizó versión clase WUIPaging a `0.10`.
	- Se corrigió error en el método `#index2target()`: el parámetro `index` recibido era ignorado, retornando siempre el target del índice actual en vez del solicitado.
	- Se corrigió error en el método `select()`: la propiedad interna de target ahora almacena el valor resuelto desde el dataset en vez del argumento crudo recibido (que podía ser numérico).
8. Se actualizó versión clase WUITabs a `0.7`.
	- Se agregó la variable CSS `--wui-tabs-tab-bordercolor-out`.
	- Se agregó la variable CSS `--wui-tabs-tab-bordercolor-over`.
	- Se agregó la variable CSS `--wui-tabs-tab-bordercolor-selected`.
	- Se agregó el estilo CSS `border` para mostrar borde de las pestañas.
	- Se agregó el estilo CSS `fill` para omitir borde de las pestañas.
	- Se agregó el estilo CSS `curve` para acentuar el radio de los bordes de las pestañas.
	- Se trasladó el estilo CSS `scroll` del elemento `.body` a `.page`.
	- Se agregó la propiedad `dataTarget` (por defecto `"target"`) y la propiedad de solo lectura `target`, con el mismo manejo de índice/target de `WUIPaging`.
	- Se agregaron los métodos `getIndex()`, `getTarget()`, `getTabs()` y `getPages()`.
	- El método `select()` ahora acepta un identificador de pestaña (`string`) además de un índice (`number`).
9. Se actualizó versión clase WUIMenubar a `0.10`.
	- Se corrigió posición de inicio del submenú en modo móvil.
10. Se actualizó versión clase WUIList a `0.9`.
	- Se agregó la variable CSS `--wui-list-cell-leftpadding`.
	- Se agregó la variable CSS `--wui-list-cell-rightpaddingt`.
	- Se renombró la variable CSS `--wui-list-button-hmargin` a `--wui-list-button-horizontalmargin`.
11. Se actualizó versión clase WUITable a `0.10`.
	- Se agregó `min-width: 0` a la regla CSS `div.wui-table`, para que el elemento pueda encogerse por debajo del ancho de su contenido cuando se usa como flex item.
	- Con `resizable: false`, el `width` de una columna ahora se aplica como `width` y `min-width` a la vez (antes solo `width`, que `table-layout: auto` trata como sugerencia y terminaba comprimiendo): se respetan los anchos pedidos y la tabla scrollea horizontalmente dentro de `div.wui-table` cuando su suma excede el contenedor. Con `resizable: true` (default) el `width` sigue actuando como `max-width`, sin cambios.
12. Se actualizó versión clase WUIForm a `0.12`.
	- Se agregó la variable CSS `--wui-form-label-inline-right`.
	- Se agregó la regla CSS `.wui-form fieldset > :is(.text, .message).small` para textos pequeños bajo la entrada de datos.
	- Se agregó la regla CSS `.wui-form fieldset > .text:is(.left, .center, .right)` para alineación de textos.
	- Se agregó `min-width: 0` a la regla CSS `.wui-form fieldset`: el user agent stylesheet del navegador aplica `min-inline-size: min-content` al `fieldset`, lo que fijaba un piso igual al ancho min-content de su contenido — un hijo ancho (por ejemplo un `.wui-table` con anchos de columna fijos) hacía crecer al fieldset, y a todo su entorno, más allá del ancho del contenedor.
13. Se actualizó versión clase WUISelectpicker a `0.14`.
	- Se renombró la variable CSS `--wui-selectpicker-viewinput-paddingleft` a `--wui-selectpicker-viewinput-leftpadding`.
14. Se actualizó versión clase WUIDatepicker a `0.12`.
	- Se renombró la variable CSS `--wui-datepicker-viewinput-paddingleft` a `--wui-datepicker-viewinput-leftpadding`.
15. Se actualizó versión clase WUITimepicker a `0.12`.
	- Se renombró la variable CSS `--wui-timepicker-viewinput-paddingleft` a `--wui-timepicker-viewinput-leftpadding`.
16. Se actualizó versión clase WUISwitch a `0.10`.
	- Se agregó el evento `change` a la propiedad `activated`.
	- Se agregó el evento `change` al método `toggle()`.
17. Se actualizó versión clase WUIButton a `0.14`.
	- Se agregó la regla CSS `.wui-button > .wui-icon:is(.float-left, .float-right).mobile-disabled` para deshabilitar en modo móvil.

## [v0.13.2] - 2026-07-22

Características:

1. Se actualizó cargador de recursos `wui.js`.
2. Se actualizó versión clase WUIBody a `0.7`.
	- Se agregó el método `importSections()`.
3. Se actualizó versión clase WUIIcon a `0.10`.
	- Se agregó el ícono `person-exclamation-line`.
	- Se agregó el ícono `person-exclamation-fill`.
	- Se agregó el ícono `person-gear-line`.
	- Se agregó el ícono `person-gear-fill`.
4. Se actualizó versión clase WUIModal a `0.10`.
	- Se corrigió en la apertura de modal con estilo `page small`. Métodos `open()` y `resposive()` forzaran `height: auto` y un desplazamiento `top` de página completa en modo móvil para el estilo `page small`, lo que impedía que la caja se ajustara a `--wui-modal-smallpage-box-height` y emergiera desde la parte inferior de la pantalla.
	- Se corrigió que el efecto `under` en modo móvil (clase `.under`, atenuado del overlay y animación de compresión de la caja) se aplicara sin importar el tipo de modal. Ahora requiere que tanto el modal que se abre como el que queda debajo sean de tipo `page` y no `small`.
	- `onStartOpen` y `onStartClose` ahora cancelan la apertura/cierre cuando retornan exactamente `false`.
5. Se actualizó versión clase WUIMenubar a `0.9`.
	- Los tooltips de los botones ahora muestran una pestaña en la parte izquierda, al igual que el estilo `.left` de `WUITooltip`, y ajustan su ancho al contenido de texto en vez de usar un tamaño fijo.
	- Se agregó la propiedad booleana `fixed` (por defecto `false`) para fijar la barra al borde de la pantalla. |
	- Se agregó la propiedad booleana `nowrapTooltips` (por defecto `false`) para mantener el texto de los tooltips en una sola línea.
6. Se actualizó versión clase WUIForm a `0.11`.
	- Se extendió el alcance de la regla `.hidden` a `.field`, `text` y `.message`.
	- Se agregó soporte para entradas de datos de tipo arreglo (`[name="...[]"]`). Los métodos `getField()`, `getIcon()`, `getRightIcon()`, `getLabel()`, `getInput()`, `getData()`, `getText()`, `getValue()`, `setType()`, `setValue()`, `setData()`, `setText()`, `setEnabled()`, `focus()`, `blur()`, `change()` y `autosize()` ahora aceptan un parámetro `position` (por defecto `0`) para apuntar a una ocurrencia específica.
	- Se eliminaron selectores CSS muertos que dependían de una clase `.field.disabled` que `setEnabled()` nunca asignaba (openers de date/time/select). El color de la etiqueta deshabilitada ahora usa `label:has(~ input:disabled, ...)` en vez de una clase `.disabled` gestionada por JS; `setEnabled()` ya no alterna `.disabled` en la etiqueta ni en el input mismo (el input ya dependía del selector nativo `:disabled`).
7. Se actualizó versión clase WUIButton a `0.13`.
	- Se agregó el método `getText()`.
	- El estilo del estado deshabilitado ahora usa las pseudo-clases nativas `:disabled`/`:enabled` en vez de una clase `.disabled` gestionada por JS, simplificando `#setStyle()` y el setter `enabled`.

## [v0.13.1] - 2026-07-20

Características:

1. Se actualizó cargador de recursos `wui.js`.
2. Se actualizó versión clase WUIHead a `0.4`.
	- Se refactorizó el código JS.
3. Se actualizó versión clase WUIBody a `0.6`.
	- Se refactorizó el código JS.
	- Se forzó nomenclatura camelCase en siglas de métodos públicos: `openURL()` → `openUrl()`.
4. Se actualizó versión clase WUIIcon a `0.9`.
	- Se agregaron los íconos `mail-check-line`, `mail-check-fill`, `mail-exclamation-line` y `mail-exclamation-line`.
	- Se refactorizó el código CSS.
	- Se corrigió nomenclatura kebab-case en 11 clases de color (`darkSlateGray`, `slateGrey`, `lightSlateGrey`, `aliceBlue`, `darkTurquoise`, `deepSkyBlue`, `dodgerBlue`, `cornflowerBlue`, `rebeccaPurple`, `darkViolet`, `deepPink`) → `dark-slate-gray`, `slate-grey`, `light-slate-grey`, `alice-blue`, `dark-turquoise`, `deep-sky-blue`, `dodger-blue`, `cornflower-blue`, `rebecca-purple`, `dark-violet`, `deep-pink`. **Cambio incompatible**: el HTML que use las clases antiguas debe actualizarse.
5. Se actualizó versión clase WUIFade a `0.5`.
	- Se refactorizó el código JS.
	- Se reemplazó el método estático expuesto `_initClass()` por un bloque de inicialización estático, ejecutado automáticamente al evaluarse la clase.
6. Se actualizó versión clase WUILoader a `0.7`.
	- Se refactorizó el código JS.
7. Se actualizó versión clase WUITooltip a `0.6`.
	- Se refactorizó el código JS.
8. Se actualizó versión clase WUIModal a `0.9`.
	- Se refactorizó el código JS.
	- Se refactorizó el código CSS.
	- Se reemplazó el método estático expuesto `_initClass()` por un bloque de inicialización estático, ejecutado automáticamente al evaluarse la clase.
	- Se corrigió error en estilo CSS de scroll.
9. Se actualizó versión clase WUIPaging a `0.9`.
	- Se corrigió error en estilo CSS de scroll.
10. Se actualizó versión clase WUISlider a `0.8`.
	- Se refactorizó el código JS.
	- Se refactorizó el código CSS.
11. Se actualizó versión clase WUITabs a `0.6`.
	- Se refactorizó el código JS.
	- Se refactorizó el código CSS.
	- Se corrigió error en estilo CSS de scroll.
12. Se actualizó versión clase WUIMenubar a `0.8`.
	- Se refactorizó el código JS.
	- Se refactorizó el código CSS.
	- Se renombró el método `getButton()` a `getButtonOptions()`: el método retorna el objeto de opciones/configuración del botón, no un elemento del DOM ni una instancia de botón.
13. Se actualizó versión clase WUIList a `0.8`.
	- Se refactorizó el código JS.
	- Se refactorizó el código CSS.
	- Se corrigió error en estilo CSS de scroll.
14. Se actualizó versión clase WUITable a `0.9`.
	- Se refactorizó el código JS.
	- Se refactorizó el código CSS.
	- Se corrigió error en estilo CSS de scroll.
15. Se actualizó versión clase WUIForm a `0.10`.
	- Se refactorizó el código JS.
	- Se refactorizó el código CSS.
	- Se corrigió error en el tamaño de los textos en modo escritorio y móvil.
	- Se corrigió error en estilo CSS de scroll.
	- Se agregó el método `closeKeyboard()`.
	- Se renombró el método `getRighticon()` a `getRightIcon()` para forzar nomenclatura camelCase.
16. Se actualizó versión clase WUIFormat a `0.5`.
	- Se reemplazó el método estático expuesto `_initClass()` por un bloque de inicialización estático, ejecutado automáticamente al evaluarse la clase.
	- Se forzó nomenclatura camelCase en siglas de métodos públicos: `validateURL()` → `validateUrl()`, `validateURLList()` → `validateUrlList()`, `validateNID()` → `validateNid()`.
17. Se actualizó versión clase WUISelectpicker a `0.13`.
	- Se refactorizó el código JS.
	- Se refactorizó el código CSS.
	- Se agregó la propiedad de cadena `name`.
	- Se corrigió error en el tamaño de los textos en modo escritorio y móvil.
	- Se corrigió error en estilo CSS de scroll.
	- Se eliminó la variable CSS `--wui-selectpicker-box-button-textsize`.
	- Se reemplazó el método estático expuesto `_initClass()` por un bloque de inicialización estático, ejecutado automáticamente al evaluarse la clase.
	- `open()` ahora detecta elementos ancestros que recortan contenido mediante `overflow: hidden|auto|scroll|clip` y reduce `maxOptions` para que la lista completa de opciones permanezca visible dentro del límite de recorte más cercano, en vez de considerar únicamente el viewport (solo en modo escritorio).
	- Se corrigió que `#loadBox()` desplazara el scroll a una posición no alineada a un múltiplo del alto de fila al centrar la opción seleccionada, provocando que la primera o la última opción visible se viera recortada. La posición de scroll ahora se redondea a la fila completa más cercana, dejando un espacio consistente (igual al padding del contenedor) antes de la primera opción visible.
18. Se actualizó versión clase WUIDatepicker a `0.11`.
	- Se refactorizó el código JS.
	- Se reemplazó el método estático expuesto `_initClass()` por un bloque de inicialización estático, ejecutado automáticamente al evaluarse la clase.
	- Se agregó la propiedad de cadena `name`.
19. Se actualizó versión clase WUITimepicker a `0.11`.
	- Se refactorizó el código JS.
	- Se refactorizó el código CSS.
	- Se agregó la propiedad de cadena `name`.
	- Se corrigió error en estilo CSS de scroll.
20. Se actualizó versión clase WUIColorpicker a `0.12`.
	- Se refactorizó el código JS.
	- Se refactorizó el código CSS.
	- Se agregó la propiedad de cadena `name`.
	- Se corrigió error en estilo CSS de scroll.
21. Se actualizó versión clase WUISwitch a `0.9`.
	- Se refactorizó el código JS.
	- Se agregó la propiedad de cadena `name`.
	- Se agregó la propiedad booleana `boolean`.
22. Se actualizó versión clase WUIIntensity a `0.7`.
	- Se refactorizó el código JS.
	- Se refactorizó el código CSS.
	- Se agregó la propiedad de cadena `name`.
23. Se actualizó versión clase WUIButton a `0.12`.
	- Se refactorizó el código JS.
	- Se refactorizó el código CSS.

## [v0.12.0] - 2026-06-24

Características:

1. Se actualizó cargador de recursos `wui.js`.
2. Se actualizó versión clase WUIScrolly a `0.7`.
	- Se refactorizó el código CSS.
3. Se actualizó versión clase WUIIcon a `0.8`.
	- Se refactorizó el código CSS.
	- Se corrigió error en los íconos `gitlab-fill`, `gitlab-color`, `google-fill`, `google-color`, `googledrive-fill` y `googledrive-color`.
4. Se actualizó versión clase WUILoader a `0.6`.
	- Se refactorizó el código CSS.
5. Se actualizó versión clase WUITooltip a `0.5`.
	- Se refactorizó el código CSS.
6. Se actualizó versión clase WUIModal a `0.8`.
	- Se refactorizó el código CSS.
	- Se agregó compatibilidad del estilo del scroll con navegador FireFox.
7. Se actualizó versión clase WUIPaging a `0.8`.
	- Se refactorizó el código CSS.
	- Se agregó compatibilidad del estilo del scroll con navegador FireFox.
8. Se actualizó versión clase WUISlider a `0.7`.
	- Se refactorizó el código CSS.
9. Se actualizó versión clase WUITabs a `0.5`.
	- Se refactorizó el código CSS.
	- Se agregó compatibilidad del estilo del scroll con navegador FireFox.
10. Se actualizó versión clase WUIMenubar a `0.7`.
	- Se refactorizó el código CSS.
11. Se actualizó versión clase WUIList a `0.7`.
	- Se refactorizó el código CSS.
	- Se agregó compatibilidad del estilo del scroll con navegador FireFox.
12. Se actualizó versión clase WUITable a `0.8`.
	- Se refactorizó el código CSS.
	- Se agregó compatibilidad del estilo del scroll con navegador FireFox.
13. Se actualizó versión clase WUIForm a `0.9`.
	- Se refactorizó el código CSS.
	- Se agregó compatibilidad del estilo del scroll con navegador FireFox.
14. Se actualizó versión clase WUISelectpicker a `0.12`.
	- Se refactorizó el código CSS.
	- Se agregó compatibilidad del estilo del scroll con navegador FireFox.
15. Se actualizó versión clase WUIDatepicker a `0.10`.
	- Se refactorizó el código CSS.
16. Se actualizó versión clase WUITimepicker a `0.10`.
	- Se refactorizó el código CSS.
	- Se agregó compatibilidad del estilo del scroll con navegador FireFox.
17. Se actualizó versión clase WUIColorpicker a `0.11`.
	- Se refactorizó el código CSS.
	- Se agregó compatibilidad del estilo del scroll con navegador FireFox.
18. Se actualizó versión clase WUISwitch a `0.8`.
	- Se refactorizó el código CSS.
19. Se actualizó versión clase WUIIntensity a `0.6`.
	- Se refactorizó el código CSS.
20. Se actualizó versión clase WUIButton a `0.11`.
	- Se refactorizó el código CSS.

## [v0.11.0] - 2026-06-12

Características:

1. Se actualizó cargador de recursos `wui.js`.
2. Se actualizó versión clase WUICookie a `0.5`.
	- Se refactorizó el código JS.
3. Se actualizó versión clase WUIBody a `0.5`.
	- Se refactorizó el código JS.
4. Se actualizó versión clase WUILanguage a `0.6`.
	- Se refactorizó el código JS.
5. Se actualizó versión clase WUIScrolly a `0.6`.
	- Se refactorizó el código JS.
6. Se actualizó versión clase WUIIcon a `0.7`.
	- Se agregó la clase JS `WUIIcon`.
	- Se corrigió error en los íconos `claude-color` y `wuijs-color`.
7. Se actualizó versión clase WUIFade a `0.4`.
	- Se refactorizó el código JS.
	- Se corrigió error en caso en métodos `in()` y `out()` cuando el parámetro `target` no existía.
8. Se actualizó versión clase WUILoader a `0.5`.
	- Se refactorizó el código JS.
9. Se actualizó versión clase WUITooltip a `0.4`.
	- Se refactorizó el código JS.
	- Se corrigió error en el posicionamiento del tooltip cuando el texto tiene más de una línea.
10. Se actualizó versión clase WUISlider a `0.6`.
	- Se refactorizó el código JS.
11. Se actualizó versión clase WUITabs a `0.4`.
	- Se agregó la variable CSS `--wui-tabs-shadowcolor`.
	- Se agregó la variable CSS `--wui-tabs-borderradius`.
	- Se agregó la variable CSS `--wui-tabs-borderwidth`.
	- Se agregó la variable CSS `--wui-tabs-bordercolor`.
	- Se agregó la variable CSS `--wui-tabs-bgcolor`.
	- Se agregó la variable CSS `--wui-tabs-scroll-bgcolor-out`.
	- Se agregó la variable CSS `--wui-tabs-scroll-bgcolor-over`.
	- Se agregó la variable CSS `--wui-tabs-tab-bgcolor-selected`.
	- Se agregó la variable CSS `--wui-tabs-tab-iconcolor-selected`.
	- Se agregó la variable CSS `--wui-tabs-tab-textcolor-selected`.
	- Se eliminó la variable CSS `--wui-tabs-tab-iconcolor-mobile`.
	- Se agregó la propiedad de selección `layout`.
	- Se refactorizó el código JS.
12. Se actualizó versión clase WUIMenubar a `0.6`.
	- Se agregó la propiedad booleana `centered`.
	- Se agregó la propiedad booleana `separations`.
	- Se mejoró la visualización de cierre del submenú en modo móvil.
	- Se refactorizó el código JS.
	- Se corrigió error en apertura de submenú en modo móvil.
13. Se actualizó versión clase WUIList a `0.6`.
	- Se refactorizó el código JS.
14. Se actualizó versión clase WUITable a `0.7`.
	- Se refactorizó el código JS.
15. Se actualizó versión clase WUIForm a `0.8`.
	- Se corrigió error de visualización en el estilo del scroll en modo móvil.
16. Se actualizó versión clase WUISelectpicker a `0.11`.
	- Se mejoró el cálculo del alto de la caja de selección según el área disponible para despliegue y las propiedades `openDirection` y `hidden`.
	- Se corrigió error en la ejecución de la propiedad `onChange` en el evento del botón "aceptar", cuando la propiedad `autochange` era verdadera.
	- Se corrigió error de visualización en el estilo del scroll.
17. Se actualizó versión clase WUIDatepicker a `0.9`.
	- Se corrigió error en apertura del calendario.
18. Se actualizó versión clase WUIColorpicker a `0.10`.
	- Se corrigió error de visualización en la lista de colores.
19. Se actualizó versión clase WUIButton a `0.10`.
	- Se agregó la variable CSS `--wui-button-mobile-submit-minwidth`.
	- Se agregó el método `getIcon()`.

## [v0.10.0] - 2026-06-03

Características:

1. Se actualizó cargador de recursos `wui.js`.
2. Se actualizó versión clase WUIModal a `0.7`.
	- Se refactorizó el código JS.
3. Se actualizó versión clase WUIPaging a `0.7`.
	- Se agregó el parámetro booleano `instant` al método `select`.
	- Se refactorizó el código JS.
4. Se actualizó versión clase WUIForm a `0.7`.
	- Se adaptó CSS para WUISelectpicker `0.10`.
	- Se refactorizó el código JS.
5. Se actualizó versión clase WUIFormat a `0.4`.
	- Se agregó el método `Number.prototype.wuiSetDefaults()`.
	- Se agregó el método `String.prototype.wuiSetDefaults()`.
	- Se agregó el método `Date.prototype.wuiSetDefaults()`.
	- Se actualizó la lista de TLDs `String.prototype.wuiConstants.tlds` a versión `20260602`.
	- Se actualizó la lista de idiomas `Date.prototype.wuiConstants.locales` a versión `20250617`.
	- Se refactorizó el código JS.
6. Se actualizó versión clase WUISelectpicker a `0.10`.
	- Se agregó la propiedad de función `onClose`.
	- Se agregó efecto fadein y fadeout en la apertura y cierre de la caja de selección en modo móvil y oculto.
	- Se corrigió error de carga de valores de opción desde los elemento html preexistentes.
	- Se corrigió error de prioridad z-index del elemento overlay.
	- Se refactorizó el código JS.
7. Se actualizó versión clase WUIDatepicker a `0.8`.
	- Se agregó la propiedad booleana `hidden`.
	- Se agregó la propiedad de función `onClose`.
	- Se refactorizó el código JS.
8. Se actualizó versión clase WUITimepicker a `0.9`.
	- Se agregó la propiedad booleana `hidden`.
	- Se agregó la propiedad de función `onClose`.
	- Se refactorizó el código JS.
9. Se actualizó versión clase WUIColorpicker a `0.9`.
	- Se agregó la propiedad booleana `hidden`.
	- Se agregó la propiedad de función `onClose`.
	- Se refactorizó el código JS.
10. Se actualizó versión clase WUISwitch a `0.7`.
	- Se refactorizó el código JS.
11. Se actualizó versión clase WUIIntensity a `0.5`.
	- Se refactorizó el código JS.
12. Se actualizó versión clase WUIButton a `0.9`.
	- Se refactorizó el código JS.

## [v0.9.2] - 2026-05-28

Características:

1. Revisión clase WUISelectpicker a `0.9`.

## [v0.9.1] - 2026-05-28

Características:

1. Revisión clase WUISelectpicker a `0.9`.

## [v0.9.0] - 2026-05-28

Características:

1. Se actualizó cargador de recursos `wui.js`.
2. Se actualizó versión clase WUISelectpicker a `0.9`.
	- Se corrigió error en la carga de las opciones del componente en base a elementos `<select>` previamente cargados.

## [v0.8.1] - 2026-05-28

Características:

1. Se actualizó cargador de recursos `wui.js`.
2. Se actualizó versión clase WUIPaging a `0.6`.
	- Se mejoró el manejo de páginas fuera de vista.

## [v0.8.0] - 2026-05-26

Características:

1. Se actualizó cargador de recursos `wui.js`.
2. Se actualizó versión clase WUILanguage a `0.6`.
	- Se agregó el parámetro `callback` al método `load()`.
	- Se corrigió error en el método `refresh()`.
3. Se actualizó versión clase WUIIcon a `0.5`.
	- Se agregó el ícono `.print-line`.
	- Se agregó el ícono `.print-fill`.
	- Se agregó el ícono `.threedots-horizontal`.
	- Se agregó el ícono `.threedots-vertical`.
	- Se agregó el ícono `.blockquote-left-line`.
	- Se agregó el ícono `.blockquote-right-line`.
	- Se agregó el ícono `.code-line`.
	- Se agregó el ícono `.code-slash-line`.
4. Se actualizó versión clase WUIModal a `0.6`.
	- Se actualizó valores de las variables CSS en archivo `.root.css`.
	- Se actualizó el padding horizontal en el título del modal para mayor exposición.
5. Se actualizó versión clase WUIPaging a `0.5`.
	- Se actualizó valores de las variables CSS en archivo `.root.css`.
6. Se actualizó versión clase WUIList a `0.5`.
	- Se actualizó valores de las variables CSS en archivo `.root.css`.
7. Se actualizó versión clase WUITable a `0.6`.
	- Se actualizó valores de las variables CSS en archivo `.root.css`.
8. Se actualizó versión clase WUIForm a `0.6`.
	- Se actualizó valores de las variables CSS en archivo `.root.css`.
	- Se agregó el método `getRighticon()`.
9. Se actualizó versión clase WUISelectpicker a `0.8`.
	- Se agregó la propiedad booleana `required`.
	- Se agregó la propiedad booleana `hidden`.
	- Se agregó la propiedad booleana `autochange`.
	- Se agregó la opción de texto `textClass`.
	- Se renombró la variable CSS `--wui-selectpicker-box-button-bordercolor` a `--wui-selectpicker-mobile-box-button-bordercolor`.
	- Se agregó la variable CSS `--wui-selectpicker-box-button-maxwidth`.
	- Se agregó la variable CSS `--wui-selectpicker-box-button-height`.
	- Se agregó la variable CSS `--wui-selectpicker-box-button-borderwidth`.
	- Se agregó la variable CSS `--wui-selectpicker-box-button-bordercolor-out`.
	- Se agregó la variable CSS `--wui-selectpicker-box-button-bordercolor-over`.
	- Se agregó la variable CSS `--wui-selectpicker-box-button-bgcolor-out`.
	- Se agregó la variable CSS `--wui-selectpicker-box-button-bgcolor-over`.
	- Se agregó la variable CSS `--wui-selectpicker-box-button-horizpadding`.
	- Se agregó la variable CSS `--wui-selectpicker-box-button-vertpadding`.
	- Se agregó la variable CSS `--wui-selectpicker-box-button-textsize`.
	- Se renombró el método `refresh` a `setOptions`.
	- Se actualizó valores de las variables CSS en archivo `.root.css`.
10. Se actualizó versión clase WUITimepicker a `0.8`.
	- Se actualizó valores de las variables CSS en archivo `.root.css`.
11. Se actualizó versión clase WUIColorpicker a `0.8`.
	- Se actualizó valores de las variables CSS en archivo `.root.css`.
12. Se actualizó versión clase WUIButton a `0.8`.
	- Se optimizó el método `init()`.
	- Se corrigió error al cargar la propiedad `textData`.

## [v0.7.1] - 2026-05-16

Características:

1. Se actualizó cargador de recursos `wui.js`.
2. Se actualizó versión clase WUIBody a `0.4`.
	- Se agregó el método `isCompleted()`.
3. Se actualizó versión clase WUILanguage a `0.4`.
	- Se corrigió error en el método `load()`.
4. Se actualizó versión clase WUIIcon a `0.5`.
	- Se renombró la clase `.columnsgap-line` a `.columns-gap-line`.
	- Se agregó el ícono `.columns-line`.
	- Se agregó el ícono `.columns-x2-line`.
	- Se agregó el ícono `.columns-x3-line`.
	- Se agregó el ícono `.grid3x2-gap-line`.
	- Se agregó el ícono `.grid3x3-gap-line`.
	- Se agregó el ícono `.leftbar-line`.
	- Se agregó el ícono `.leftbar-fill`.
	- Se agregó el ícono `.rightbar-line`.
	- Se agregó el ícono `.rightbar-fill`.
5. Se actualizó versión clase WUIMenubar a `0.5`.
	- Se agregó la propiedad booleana `hiddenPassiveBorder`.
	- Se agregó la variable CSS `--wui-menubar-shadowopacity`.
	- Se agregó la variable CSS `--wui-menubar-bar-borderradius`.
	- Se agregó la variable CSS `--wui-menubar-bar-button-borderradius`.
	- Se agregó la variable CSS `--wui-menubar-submenu-borderradius`.
	- Se agregó la variable CSS `--wui-menubar-submenu-button-borderradius`.
	- Se agregó la variable CSS `--wui-menubar-mobile-bar-bgcolor-top`.
	- Se agregó la variable CSS `--wui-menubar-mobile-bar-bgcolor-bottom`.
	- Se eliminó la variable CSS `--wui-menubar-borderradius`.
6. Se actualizó versión clase WUISelectpicker a `0.7`.
	- Se agregó la propiedad de arreglo `options`.
	- Se agregó la propiedad de cadena `boxAlign`. Valores: `"left"`, `"center"`, `"right"`.
	- Se agregó la propiedad booleana `viewicon`, para mostrar los íconos de la opción seleccionada.
	- Se agregó la propiedad booleana `viewtest`, para mostrar los textos de la opción seleccionada.
	- Se renombró el método `loadOptions` a `refresh`.
	- Se renombró la opción de ícono `icon` a `iconClass`.
	- Se renombró la variable CSS `--wui-selectpicker-bordercolor` a `--wui-selectpicker-bordercolor-out`.
	- Se agregó la variable CSS `--wui-selectpicker-bordercolor-over`.
	- Se agregó la variable CSS `--wui-selectpicker-bordercolor-disabled`.
	- Se agregó la variable CSS `--wui-selectpicker-viewicon-iconsize`.
	- Se agregó la variable CSS `--wui-selectpicker-viewicon-icongap`.
	- Se agregó la variable CSS `--wui-selectpicker-viewicon-iconcolor`.
	- Se agregó la variable CSS `--wui-selectpicker-box-shadowopacity`.
	- Se agregó la variable CSS `--wui-selectpicker-box-width`.
	- Se corrigió error de visualización de la caja cuando no existen opciones.
	- Se corrigió error de uso de opción de ícono.
	- Se corrigió error en la acción cancelar en el modo móvil.
7. Se actualizó versión clase WUIDatepicker a `0.7`.
	- Se renombró la variable CSS `--wui-datepicker-bordercolor` a `--wui-datepicker-bordercolor-out`.
	- Se agregó la variable CSS `--wui-datepicker-bordercolor-over`.
	- Se agregó la variable CSS `--wui-datepicker-bordercolor-disabled`.
	- Se agregó la variable CSS `--wui-datepicker-box-shadowopacity`.
8. Se actualizó versión clase WUITimepicker a `0.7`.
	- Se renombró la variable CSS `--wui-timepicker-bordercolor` a `--wui-timepicker-bordercolor-out`.
	- Se agregó la variable CSS `--wui-timepicker-bordercolor-over`.
	- Se agregó la variable CSS `--wui-timepicker-bordercolor-disabled`.
	- Se agregó la variable CSS `--wui-timepicker-box-shadowopacity`.
9. Se actualizó versión clase WUIColorpicker a `0.7`.
	- Se agregó la variable CSS `--wui-colorpicker-box-shadowopacity`.

## [v0.7.0] - 2026-05-14

Características:

1. Se actualizó cargador de recursos `wui.js`.
2. Se actualizó versión clase WUIButton a `0.7`.
	- Se corrigió error de sobreescritura de las propiedades `iconClass`, `textClass`, `text` y `textData` al momento de construir el elemento HTML.

## [v0.6.2] - 2026-05-08

Características:

1. Se actualizó cargador de recursos `wui.js`.
2. Se actualizó versión clase WUIDatepicker a `0.6`.
	- Se corrigió error de posición de la caja del selector de fecha al mostrarse en dispositivos móviles.
3. Se actualizó versión clase WUITimepicker a `0.6`.
	- Se corrigió error de posición de la caja del selector de hora al mostrarse en dispositivos móviles.
4. Se actualizó versión clase WUIColorpicker a `0.6`.
	- Se corrigió error de posición de la caja del selector de colores al mostrarse en dispositivos móviles.

## [v0.6.1] - 2026-05-06

Características:

1. Liberación del sitio oficial de documentación de WUI/JS: [https://docs.wuijs.dev](https://docs.wuijs.dev)
2. Se actualizó cargador de recursos `wui.js`.
3. Se actualizó versión clase WUIIcon a `0.4`.
	- Se agregó el ícono `.copy-line`.
	- Se agregó el ícono `.copy-fill`.
	- Se agregó el ícono `.sun-line`.
	- Se agregó el ícono `.sun-fill`.
4. Se actualizó versión clase WUISelectpicker a `0.6`.
	- Se mejoró evento `onChange` para que se dispare de manera diferida en dispositivos móviles (al presionar el botón Aceptar) y de manera inmediata en los navegadores de escritorio.
5. Se actualizó versión clase WUIButton a `0.6`.
	- Se agregó el argumento `selected` de tipo `booleano` a los parámetros `onClick` y `onDblClick`.
	- Se modificó set de propiedades `textClass`, `textData`, `iconClass` e `iconImage` para actualizar construcción HTML del botón.
	- Se modificó set de propiedades `submit`, `warning` y `flat` para actualizar estilos CSS del botón.

## [v0.6.0] - 2026-05-01

Características:

1. Se actualizó cargador de recursos `wui.js`.
2. Se actualizó versión clase WUIBody a `0.3`.
	- Se agregó el método `destroy()`.
3. Se actualizó versión clase WUILanguage a `0.3`.
	- Se agregó el método `destroy()`.
4. Se actualizó versión clase WUIScrolly a `0.5`.
	- Se agregó archivo `.root.css` con los valores por defecto de las variables CSS.
	- Se agregó el método `destroy()`.
	- Se actualizó el método `init()` para almacenar referencias a los handlers de eventos a nivel de documento para una correcta limpieza.
5. Se actualizó versión clase WUIIcon a `0.3`.
	- Se agregó archivo `.root.css` con los valores por defecto de las variables CSS.
	- Se agregó el ícono `.exclamation-octagon-line`.
	- Se agregó el ícono `.warning-octagon-line`.
	- Se agregó el ícono `.exclamation-octagon-fill`.
	- Se agregó el ícono `.warning-octagon-fill`.
	- Se agregó el ícono `.x-triangle-line`.
	- Se agregó el ícono `.close-triangle-line`.
	- Se agregó el ícono `.error-triangle-line`.
	- Se agregó el ícono `.x-triangle-fill`.
	- Se agregó el ícono `.close-triangle-fill`.
	- Se agregó el ícono `.error-triangle-fill`.
	- Se agregó el ícono `.claude-fill`.
	- Se agregó el ícono `.claude-color`.
6. Se actualizó versión clase WUIFade a `0.3`
	- Se agregó archivo `.root.css` con los valores por defecto de las variables CSS.
7. Se actualizó versión clase WUILoader a `0.4`.
	- Se agregó archivo `.root.css` con los valores por defecto de las variables CSS.
	- Se agregó el método `destroy()`.
8. Se actualizó versión clase WUITooltip a `0.3`.
	- Se agregó archivo `.root.css` con los valores por defecto de las variables CSS.
	- Se agregó el método `destroy()`.
	- Se actualizó el método `init()` para almacenar referencias a los handlers de eventos por elemento para una correcta limpieza.
9. Se actualizó versión clase WUIModal a `0.5`.
	- Se agregó archivo `.root.css` con los valores por defecto de las variables CSS.
	- Se agregó el método `destroy()`.
10. Se actualizó versión clase WUIPaging a `0.4`.
	- Se agregó archivo `.root.css` con los valores por defecto de las variables CSS.
	- Se agregó el método `destroy()`.
	- Se corrigió error en el estilo personalizado de la barra de desplazamiento webkit (conflicto con `scrollbar-color` e incompatibilidad del pseudo-selector `:is()`).
11. Se actualizó versión clase WUISlider a `0.5`.
	- Se agregó archivo `.root.css` con los valores por defecto de las variables CSS.
	- Se agregó el método `destroy()`.
	- Se actualizó el método `load()` para almacenar referencias a los handlers de eventos a nivel de documento por slide para una correcta limpieza.
12. Se actualizó versión clase WUITabs a `0.3`.
	- Se agregó archivo `.root.css` con los valores por defecto de las variables CSS.
	- Se agregó el método `destroy()`.
13. Se actualizó versión clase WUIMenubar a `0.4`.
	- Se agregó archivo `.root.css` con los valores por defecto de las variables CSS.
	- Se corrigió error en la carga del estilo de los botones deshabilitados de la barra de menú (`--wui-menubar-bar-button-textcolor-disabled`).
	- Se corrigió el método `destroy()`: el elemento raíz no se eliminaba del DOM.
14. Se actualizó versión clase WUIList a `0.4`.
	- Se agregó archivo `.root.css` con los valores por defecto de las variables CSS.
	- Se corrigió error en el estilo personalizado de la barra de desplazamiento webkit (conflicto con `scrollbar-color` e incompatibilidad del pseudo-selector `:is()`).
15. Se actualizó versión clase WUITable a `0.5`.
	- Se agregó archivo `.root.css` con los valores por defecto de las variables CSS.
	- Se agregó la variable CSS `--wui-table-column-bordercolor-disabled`.
	- Se agregó la variable CSS `--wui-table-row-bordercolor-disabled`.
	- Se corrigió error en el estilo personalizado de la barra de desplazamiento webkit (conflicto con `scrollbar-color` e incompatibilidad del pseudo-selector `:is()`).
16. Se actualizó versión clase WUIForm a `0.5`.
	- Se agregó archivo `.root.css` con los valores por defecto de las variables CSS.
	- Se agregó el método `destroy()`.
	- Se actualizó `#darkModeListener()` para almacenar referencias al observer y al handler del media query para una correcta limpieza.
	- Se corrigió error en el estilo personalizado de la barra de desplazamiento webkit (conflicto con `scrollbar-color` e incompatibilidad del pseudo-selector `:is()`).
17. Se actualizó versión clase WUISelectpicker a `0.5`.
	- Se agregó archivo `.root.css` con los valores por defecto de las variables CSS.
	- Se actualizó `#darkModeListener()` para almacenar referencias al observer y al handler del media query para una correcta limpieza.
	- Se actualizó el método `destroy()` para desconectar el observer de dark mode y el listener del media query.
	- Se corrigió error en la carga del estilo de los bordes de las opciones (`--wui-selectpicker-box-option-bordercolor-out`).
	- Se corrigió error en el estilo personalizado de la barra de desplazamiento webkit (conflicto con `scrollbar-color` e incompatibilidad del pseudo-selector `:is()`).
18. Se actualizó versión clase WUIDatepicker a `0.5`.
	- Se agregó archivo `.root.css` con los valores por defecto de las variables CSS.
	- Se actualizó `#darkModeListener()` para almacenar referencias al observer y al handler del media query para una correcta limpieza.
	- Se actualizó el método `destroy()` para desconectar el observer de dark mode y el listener del media query.
19. Se actualizó versión clase WUITimepicker a `0.5`.
	- Se agregó archivo `.root.css` con los valores por defecto de las variables CSS.
	- Se actualizó `#darkModeListener()` para almacenar referencias al observer y al handler del media query para una correcta limpieza.
	- Se actualizó el método `destroy()` para desconectar el observer de dark mode y el listener del media query.
	- Se corrigió error en el estilo personalizado de la barra de desplazamiento webkit (conflicto con `scrollbar-color` e incompatibilidad del pseudo-selector `:is()`).
20. Se actualizó versión clase WUIColorpicker a `0.5`.
	- Se agregó archivo `.root.css` con los valores por defecto de las variables CSS.
	- Se actualizó `#darkModeListener()` para almacenar referencias al observer y al handler del media query para una correcta limpieza.
	- Se actualizó el método `destroy()` para desconectar el observer de dark mode y el listener del media query.
	- Se corrigió error en el estilo personalizado de la barra de desplazamiento webkit (conflicto con `scrollbar-color` e incompatibilidad del pseudo-selector `:is()`).
21. Se actualizó versión clase WUISwitch a `0.6`.
	- Se agregó archivo `.root.css` con los valores por defecto de las variables CSS.
22. Se actualizó versión clase WUIIntensity a `0.4`.
	- Se agregó archivo `.root.css` con los valores por defecto de las variables CSS.
	- Se corrigió error en la carga del estilo en estado deshabilitado (`--wui-intensity-bordercolor-disabled`).
23. Se actualizó versión clase WUIButton a `0.5`.
	- Se agregó archivo `.root.css` con los valores por defecto de las variables CSS.
	- Se agregó el método `destroy()`.
	- Se agregó la variable CSS `--wui-button-default-borderwidth`.
	- Se agregó la variable CSS `--wui-button-default-horizpadding`.
	- Se agregó la variable CSS `--wui-button-default-vertpadding`.
	- Se agregó la variable CSS `--wui-button-mobile-default-minwidth`.
	- Se corrigió error en la carga del estilo de botones de tipo submit en estado seleccionado (`--wui-button-submit-bgcolor-selected`) y deshabilitado (`--wui-button-submit-bgcolor-disabled`).

## [v0.5.2] - 2026-04-19

Características:

1. Se actualizó cargador de recursos `wui.js`.
2. Se actualizó versión clase WUIModal a `0.4`.
	- Se agregó la variable CSS `--wui-modal-mobile-page-box-topmargin` para mejorar compatibilidad con pantallas iPhone.
	- Se agregó la variable CSS `--wui-modal-mobile-page-box-borderradius-maximized` para mejorar compatibilidad con pantallas iPhone.
	- Se corrigió error en el método `close()` donde no se redimensionaba el modal subyacente al cerrar el modal actual.
3. Se actualizó versión clase WUIMenubar a `0.3`.
	- Se agregó la propiedad `compacted`.
	- Se agregó la variable CSS `--wui-menubar-mobile-bar-horizpadding` para mejorar compatibilidad con pantallas iPhone.
	- Se agregó la variable CSS `--wui-menubar-mobile-bar-vertpadding` para mejorar compatibilidad con pantallas iPhone.
4. Actualización versión clase WUISelectpicker a `0.4`.
	- Se mejoró el método `init()` para soporte de elementos HTML vacíos.
5. Actualización versión clase WUIDatepicker a `0.4`.
	- Se mejoró el método `init()` para soporte de elementos HTML vacíos.
6. Actualización versión clase WUITimepicker a `0.4`.
	- Se mejoró el método `init()` para soporte de elementos HTML vacíos.
7. Actualización versión clase WUIColorpicker a `0.4`.
	- Se mejoró el método `init()` para soporte de elementos HTML vacíos.
8. Actualización versión clase WUISwitch a `0.5`.
	- Se mejoró el método `init()` para soporte de elementos HTML vacíos.
9. Actualización versión clase WUIIntensity a `0.3`.
	- Se mejoró el método `init()` para soporte de elementos HTML vacíos.
10. Actualización versión clase WUIButton a `0.4`.
	- Se agregó la propiedad `textClass`.
	- Se agregó la propiedad `textData`.
	- Se agregó la propiedad `iconClass`.
	- Se agregó la propiedad `iconImage`.
	- Se agregó la propiedad `submit`.	
	- Se agregó la propiedad `warning`.
	- Se agregó la propiedad `flat`.
	- Se mejoró el método `init()` para soporte de elementos HTML vacíos.

## [v0.5.1] - 2026-04-09

Características:

1. Se actualizó cargador de recursos `wui.js`.

## [v0.5.0] - 2026-04-09

Características:

> [!NOTE]
> Se cambió el dueño del repositorio oficial de **@wuijsproject** a **@wui-js** con el fin de tener integridad entre las cuentas en GitHub y NPM.

1. Habilitación de instalación vía NPM.
2. Cambio de nombre del repositorio de `wuijs-lib` a `wuijs-main-lib` para que las rutas de los modos de instalación vía GitHub y NPM fuesen análogas.
3. Cambio de nombre del directorio fuente de `src/wui` a `src/wui-js/main` para dar soporte a integración con otras librerías del proyecto WUI/JS.
4. Se actualizó el cargador de recursos `wui.js`.

## [v0.4.0] - 2026-03-20

Características:

1. Se renombraron los directorios y archivos fuente a minúscula (ej: `src/WUI/Slider/WUISlider-0.3.js` → `src/wui/slider/wui-slider-0.4.js`).
2. Se agregó el cargador de recursos `wui.js`.
3. Actualización versión clase WUICookie a `0.4`.
	- Se renombró el directorio y archivos a minúscula.
	- Se corrigió error en el método `get()` donde un espacio inicial en la cadena de la cookie causaba un desplazamiento de índice, retornando `=valor` en lugar de `valor`.
4. Actualización versión clase WUIHead a `0.3`.
	- Se renombró el directorio y archivos a minúscula.
5. Actualización versión clase WUIBody a `0.3`.
	- Se renombró el directorio y archivos a minúscula.
6. Actualización versión clase WUILanguage a `0.3`.
	- Se renombró el directorio y archivos a minúscula.
7. Actualización versión clase WUIScrolly a `0.4`.
	- Se renombró el directorio y archivos a minúscula.
8. Actualización versión clase WUIIcon a `0.2`.
	- Se renombró el directorio y archivos a minúscula.
	- Se corrigió error tipográfico en los nombres de clases CSS de íconos: `excamation` → `exclamation` (clases afectadas: `exclamation-line`, `exclamation-lg-line`, `exclamation-circle-line`, `exclamation-circle-fill`, `exclamation-triangle-line`, `exclamation-triangle-fill`).
9. Actualización versión clase WUIFade a `0.2`.
	- Se renombró el directorio y archivos a minúscula.
10. Actualización versión clase WUILoader a `0.3`.
	- Se renombró el directorio y archivos a minúscula.
11. Actualización versión clase WUITooltip a `0.2`.
	- Se renombró el directorio y archivos a minúscula.
12. Actualización versión clase WUIModal a `0.3`.
	- Se renombró el directorio y archivos a minúscula.
	- Se agregó un elemento hijo `.overlay` dedicado para gestionar el fondo de superposición, reemplazando el enfoque anterior basado en la clase CSS `.over`.
	- Se corrigió la animación del modal de página en móvil, corrigiendo el cálculo de la posición `top` del modal subyacente al apilar modales.
	- Se corrigió error de la clase `.slide` en modales de página en móvil en la media query responsive.
13. Actualización versión clase WUIPaging a `0.3`.
	- Se renombró el directorio y archivos a minúscula.
14. Actualización versión clase WUISlider a `0.4`.
	- Se renombró el directorio y archivos a minúscula.
15. Actualización versión clase WUITabs a `0.2`.
	- Se renombró el directorio y archivos a minúscula.
16. Actualización versión clase WUIMenubar a `0.2`.
	- Se renombró el directorio y archivos a minúscula.
17. Actualización versión clase WUIList a `0.3`.
	- Se renombró el directorio y archivos a minúscula.
18. Actualización versión clase WUITable a `0.4`.
	- Se renombró el directorio y archivos a minúscula.
19. Actualización versión clase WUIForm a `0.4`.
	- Se renombró el directorio y archivos a minúscula.
20. Actualización versión clase WUIFormat a `0.3`.
	- Se renombró el directorio y archivos a minúscula.
21. Actualización versión clase WUISelectpicker a `0.3`.
	- Se renombró el directorio y archivos a minúscula.
22. Actualización versión clase WUIDatepicker a `0.3`.
	- Se renombró el directorio y archivos a minúscula.
23. Actualización versión clase WUITimepicker a `0.3`.
	- Se renombró el directorio y archivos a minúscula.
24. Actualización versión clase WUIColorpicker a `0.3`.
	- Se renombró el directorio y archivos a minúscula.
25. Actualización versión clase WUISwitch a `0.4`.
	- Se renombró el directorio y archivos a minúscula.
26. Actualización versión clase WUIIntensity a `0.2`.
	- Se renombró el directorio y archivos a minúscula.
27. Actualización versión clase WUIButton a `0.3`.
	- Se renombró el directorio y archivos a minúscula.

## [v0.3.0] - 2026-02-09

Características:

1. Cambio de nombre clase WUICheckbox versión 0.2 a WUISwitch versión 0.3.
2. Actualización versión clase WUICookie a `0.3`.
	- Se agregó el método `encode()`.
	- Se agregó un retorno tipo `cadena` al método `set()` con la cookie codificada.
	- Se reemplazó la sentencia `max-age` por `expires` en la codificación de la cookie.
3. Actualización versión clase WUIScrolly a `0.3`.
	- Se cambié el nombre de la variable CSS `--wui-scrolly-paging-bgcolor` a `--wui-scrolly-paging-bgcolor-hidden`.
	- Se agregó la variable CSS `--wui-scrolly-paging-bgcolor-visible`.
4. Actualización versión clase WUISlider a `0.3`.
	- Se cambié el nombre de la variable CSS `--wui-slider-dot-bgcolor` a `--wui-slider-paging-bgcolor-hidden`.
	- Se cambié el nombre de la variable CSS `--wui-slider-dot-bgcolor-selected` a `--wui-slider-paging-bgcolor-visible`.
	- Se eliminó la variable CSS `--wui-slider-dots-bgcolor`.
5. Actualización versión clase WUITable a `0.3`.
	- Se agregó la propiedad `resetPaging`.
	- Se agregó columna de relleno para mantener el ancho de la tabla.
6. Actualización versión clase WUIForm a `0.3`.
	- Se agregó compatibilidad con WUISwitch versión 0.3.
	- Se agregó el estilo de formulario "fill".
7. Actualización versión clase WUIFormat a `0.3`.
	- Se agregó el método `wuiDayName()` al tipo de dato `Date`.
	- Se agregó el método `wuiMonthName()` al tipo de dato `Date`.

## [v0.2.0] - 2025-12-01

Características:

1. Inclusión de [Documentación](https://github.com/wui-js/wuijs-main-lib/blob/main/docs/README-es.md).
2. Se agregó clase WUIMenubar versión `0.1`.
3. Se agregó clase WUIIntensity versión `0.1`.
4. Actualización versión clase WUICookie a `0.2`.
	- Se agregó soporte para valores privados.
	- Se agregó el método `remove()`, que permite eliminar una cookie mediante su nombre.
	- Se corrigió error en el método público `remove()`.
5. Actualización versión clase WUIHead a `0.2`.
	- Se mejoró el código para evitar ataques XSS.
	- Se corrigió error para asegurar referencia a elementos del DOM.
6. Actualización versión clase WUIBody a `0.2`.
	- Se agregó soporte para valores privados.
7. Actualización versión clase WUILanguage a `0.2`.
	- Se cambió el valor por defecto de la propiedad `lang` a `"en"`.
	- Se agregó soporte para valores privados.
	- Se agregó la propiedad `mode`, para dar soporte a archivo de lenguaje en formato JS y JSON.
	- Se agregó el método `refresh()`, que permite actualizar el contenido de un elemento HTML específico.
	- Se eliminó la constante global `languajes` y se reemplazó por una definición variable, opcional y externa a la clase, que es asignada mediante la propiedad `onLoad()` (ver ejemplo de implementación en [Documentación](https://github.com/wui-js/wuijs-main-lib/blob/main/docs/classes/language/wui-language-es.md)).
8. Actualización versión clase WUIScrolly a `0.2`.
	- Se agregó soporte para valores privados.
	- Se agregó el alias `.fadein-top` a la clase de estilo `fadein-up`.
	- Se agregó la propiedad `direction`.
	- Se agregaron los argumentos `sceneIndex`, `sceneStep` y `sceneProgress` a la propiedad `onMove()`.
9. Actualización versión clase WUILoader a `0.2`.
	- Se agregó soporte para valores privados.
	- Se corrigió error en el método `init()`.
10. Actualización versión clase WUIModal a `0.2`.
	- Se agregó soporte para valores privados.
	- Se agregó el método `destroy()`.
	- Se corrigió error en el evento de arrastre al maximizar y cerrar un modal con estilo página usando el evento `mousedown`, habilitando únicamente cuando el botón izquierdo permanece presionado.
11. Actualización versión clase WUIPaging a `0.2`.
	- Se agregó soporte para valores privados.
	- Se agregó el método `destroy()`.
12. Actualización versión clase WUISlider a `0.2`.
	- Se agregó soporte para valores privados.
	- Se corrigió error en el evento de arrastre al desplazar una diapositiva usando el evento `mousedown`, habilitando únicamente cuando el botón izquierdo permanece presionado.
	- Se corrigió error en el método `load()`.
13. Actualización versión clase WUIList a `0.2`.
	- Se agregó soporte para paginado.
	- Se agregó el método `destroy()`.
	- Se agregó la variable CSS `--wui-list-shadowcolor`.
	- Se renombró el método `first()` a `firstPage()`.
	- Se renombró el método `last()` a `lastPage()`.
	- Se renombró el método `prev()` a `prevPage()`.
	- Se renombró el método `next()` a `nextPage()`.
	- Se renombró el método `isPrevEnable()` a `hasPrevPage()`.
	- Se renombró el método `isNextEnable()` a `hasNextPage()`.
	- Se corrigió error en el evento de arrastre al aperturar y cerrar la botonera de cada fila usando el evento `mousedown`, habilitando únicamente cuando el botón izquierdo permanece presionado.
14. Actualización versión clase WUITable a `0.2`.
	- Se agregó soporte para valores privados.
	- Se agregó soporte para formato CSS claro/oscuro.
	- Se agregó el método `destroy()`.
	- Se agregó la variable CSS `--wui-table-shadowcolor`.
	- Se renombró el método `first()` a `firstPage()`.
	- Se renombró el método `last()` a `lastPage()`.
	- Se renombró el método `prev()` a `prevPage()`.
	- Se renombró el método `next()` a `nextPage()`.
	- Se renombró el método `isPrevEnable()` a `hasPrevPage()`.
	- Se renombró el método `isNextEnable()` a `hasNextPage()`.
15. Actualización versión clase WUIForm a `0.2`.
	- Se agregó soporte para valores privados.
	- Se agregó soporte para formato CSS claro/oscuro.
	- Se agregó el método `getIcon()`.
	- Se agregó la variable CSS `--wui-form-message-shadowcolor`.
16. Actualización versión clase WUIFormat a `0.2`.
	- Se agregó soporte para `"Windows Phone"` en los métodos `getOS()` y `getMobileOS()`.
	- Se agregó manejo de error en el método `wuiToString()`.
17. Actualización versión clase WUISelectpicker a `0.2`.
	- Se agregó soporte para valores privados.
	- Se agregó soporte para formato CSS claro/oscuro.
	- Se agregó la propiedad de sólo lectura `text`.
	- Se agregó el método `destroy()`.
	- Se agregó la variable CSS `--wui-selectpicker-box-shadowcolor`.
	- Se agregó posicionamiento relativo al elemento HTML.
	- Se corrigió error al cargar la propiedad `value` al instanciar el objeto.
	- Se corrigió error para asegurar referencia a elementos del DOM de tipo `HTMLInputElement`.
	- Se corrigió error en el método privado `#addHTMLOption()`.
	- Se deprecó el método `getValue()`, reemplazado por la propiedad de sólo lectura `value`.
	- Se deprecó el método `getText()`, reemplazado por la propiedad de sólo lectura `text`.
18. Actualización versión clase WUIDatepicker a `0.2`.
	- Se agregó soporte para valores privados.
	- Se agregó soporte para formato CSS claro/oscuro.
	- Se agregó el método `destroy()`.
	- Se agregó la variable CSS `--wui-datepicker-box-shadowcolor`.
	- Se agregó posicionamiento relativo al elemento HTML.
	- Se corrigió error al cargar la propiedad `value` al instanciar el objeto.
	- Se corrigió error para asegurar referencia a elementos del DOM de tipo `HTMLInputElement`.
19. Actualización versión clase WUITimepicker a `0.2`.
	- Se agregó soporte para valores privados.
	- Se agregó soporte para formato CSS claro/oscuro.
	- Se agregó el método `destroy()`.
	- Se agregó la variable CSS `--wui-timepicker-box-shadowcolor`.
	- Se agregó posicionamiento relativo al elemento HTML.
	- Se corrigió error al cargar la propiedad `value` al instanciar el objeto.
	- Se corrigió error para asegurar referencia a elementos del DOM de tipo `HTMLInputElement`.
20. Actualización versión clase WUIColorpicker a `0.2`.
	- Se agregó soporte para valores privados.
	- Se agregó soporte para formato CSS claro/oscuro.
	- Se agregó el método `destroy()`.
	- Se agregó la variable CSS `--wui-colorpicker-box-shadowcolor`.
	- Se agregó posicionamiento relativo al elemento HTML.
	- Se corrigió error para asegurar referencia a elementos del DOM de tipo `HTMLInputElement`.
21. Actualización versión clase WUICheckbox a `0.2`.
	- Se agregó soporte para valores privados.
	- Se corrigió error en el evento de arrastre al seleccionar y deseleccionar la caja de verificación usando el evento `mousedown`, habilitando únicamente cuando el botón izquierdo permanece presionado.
	- Se corrigió error para asegurar referencia a elementos del DOM de tipo `HTMLInputElement`.
22. Actualización versión clase WUIButton a `0.2`.
	- Se agregó soporte para valores privados.
	- Se agregó la propiedad `onDblClick`.
	- Se corrigió error para asegurar referencia a elementos del DOM de tipo `HTMLButtonElement`.

## [v0.1.0] - 2024-05-01

Características:

1. Versión de lanzamiento.
