# La página

Cómo está hecha la página: estructura, motor visual, temas y reglas que no se rompen.
Sustituye a `observatorio.md`, que describía el sitio anterior (una pantalla sin scroll
con siete planos sobre un campo de partículas), retirado el 2026-12-05.

## Estructura

Una página con scroll, en este orden:

| Sección | Componente | Fondo |
|---|---|---|
| Hero | `page/sitio/Hero.tsx` | cuadrícula con haces |
| Cifras | `Cifras.tsx` | plano |
| Caso 1 · Firma electrónica | `Caso.tsx` + `DiagramaFirma.tsx` | cuadrícula |
| Caso 2 · Normalización | `Caso.tsx` + `DiagramaNormalizacion.tsx` | plano |
| Caso 3 · Motor de reglas | `Caso.tsx` + `DiagramaReglas.tsx` | cuadrícula |
| Más trabajo | `MasTrabajo.tsx` + `DiagramaFlujo.tsx` | plano |
| Stack | `Stack.tsx` | cuadrícula |
| Agente y contacto | `Agente.tsx` | marino |
| Pie | `Pie.tsx` | — |

`SitePage.tsx` las monta. Todo el texto sale del bloque `site` de `profile.*.ts`; el
resto del perfil (`employments`, `projectGroups`, `skillGroups`, `facts`) es del CV.

La barra (`Nav.tsx`) es fija, en azul marino en los dos temas (`.tono-marino`): enlaces
a las secciones, «CV en PDF» como un enlace más, idioma y tema. No se desplaza ni se
oculta; lo único que se mueve es la respuesta al puntero o al foco: cada enlace aclara
su color y una línea crece bajo él (sin la línea en movimiento reducido).

## Temas

Claro y oscuro, en `tokens.css`. **Abre siempre en claro** (decisión de Wilfred,
2026-12-05), aunque el sistema esté en oscuro; si el visitante cambia el tema, se
recuerda (`lib/tema.ts`). Un script en línea en `index.html` lo fija **antes del primer
pintado**; su clave de almacenamiento debe coincidir con `CLAVE_TEMA`.

Tres clases cambian los tokens de un bloque sin tocar el resto:

- `.tono-marino`: la barra y el cierre del agente, marino en los dos temas.
- `.marino-en-oscuro`: el detalle de «Más trabajo», marino solo en oscuro.
- `.tono-claro`: tarjetas de los pasos, diagramas y tarjetas de «Más trabajo»; en oscuro
  conservan fondo claro y texto oscuro para que se distingan del marino.

## Motor visual

### Haces (`visuals/malla.ts`)

Un solo lienzo del tamaño de la ventana pinta los haces de **todas** las secciones con
cuadrícula, solo las que están a la vista. Un lienzo por sección costaba decenas de MB
en los casos, que son muy altos.

- La cuadrícula del fondo es CSS (`.malla`) y los haces corren sobre sus líneas.
  `origenMalla()` y el `background-position: 50% 0` de `.malla` **deben coincidir**: si
  se cambia uno, los haces dejan de caer sobre las líneas.
- Al entrar en una sección se siembran haces repartidos por la parte visible, con
  fundido, para que no haya un hueco de segundos sin movimiento.
- La celda bajo el puntero se ilumina.
- Colores, largo e intervalos salen de `tokens.css` (`--fx-base`, `--haz-largo`,
  `--haz-intervalo-*`) y se releen al cambiar de tema.

### Casos (`Caso.tsx`, `hooks.ts`)

- `usePaso` calcula el paso activo en cada scroll: el de la última tarjeta cuyo borde
  superior pasó la mitad de la pantalla. Un scroll rápido recorre todos los pasos.
- El conector entre tarjetas sale del punto medio inferior de una y llega al superior
  de la siguiente. Se llena con el scroll (`--avance`) y sus dos puntos se encienden.
- `useCentrado` mantiene el diagrama centrado en vertical mientras dura su sección (en
  escritorio; por debajo de 961 px queda fijo bajo la barra).
- En el diagrama, un paso superado desaparece, y sale más rápido de lo que entra el
  siguiente, para que no se solapen.
- Las chispas recorren solo los tramos entre cajas y pasan **por debajo** de ellas;
  nunca cruzan una caja con texto. Todo lo visible fluye en cadena y sincronizado.

### Cifras

Los contadores cuentan una sola vez al entrar en pantalla. Las cifras «antes → después»
(«39 s → 5 s», «24 → 0») no cuentan: el «antes» queda fijo y el «después» aparece con un
fundido.

### Chat

`ui/ChatLanzador.tsx`: botón flotante compacto que se expande con el puntero, el foco
o mientras invita. Se retira en la sección del agente y en el pie, donde estorbaría o
sería repetirlo. El aviso inicial desaparece al bajar del hero. El campo y las
sugerencias de `Agente.tsx` abren el chat real con la pregunta enviada (`lib/agente.ts`).

## Reglas

- **Movimiento reducido:** sin haces, sin chispas y con las cifras en su valor final.
- **Contraste:** todo texto bajo 24 px ≥ 4,5:1 en los dos temas y en cada fondo de
  sección, incluidas las tarjetas de vidrio.
- **Lenguaje:** la página no usa jerga del negocio (capacidad, pagaduría, libranza,
  siglas sin explicar). Se cuenta qué pasa, no el vocabulario interno.
- **Confidencialidad:** ningún nombre real de tabla, columna o esquema de GAF.
- **Diagramas:** componentes SVG con el texto desde el perfil; no hay HTML generado ni
  modal. Para cambiar un texto, se cambia en `profile.*.ts`.

## Pendiente

- Etapa responsive propia (móvil): ver `plan-cambio-grueso.md`.
- `web/public/og.png` y el banner de LinkedIn siguen con la identidad anterior (cielo
  oscuro); `tools/og/` ya usa la tipografía nueva, falta rehacer el fondo y regenerar.
