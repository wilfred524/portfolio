# Convenciones

## Contenido

Todo el copy vive en `web/src/content/profile.es.ts` y `profile.en.ts`, con la forma de
`content/types.ts`. El bloque `site` es el texto de la página; `ui.chat`, el del chat;
`employments`, `projectGroups`, `skillGroups` y `facts` los lee el CV
(`tools/cv/src/build.ts`). Un dato que cambia (una cifra, un proyecto) se corrige en
`site` y en los campos del CV a la vez.

## Diseño

Hay un solo diseño y es la página, descrita en [`sitio.md`](sitio.md). El observatorio
anterior (planos sin scroll sobre un campo de partículas) se retiró entero el
2026-12-05.

- Los tokens viven en `web/src/styles/tokens.css` y son el único sitio con valores de
  color, tipografía y ritmo, en los dos temas. Un color escrito a mano en `sitio.css` es
  un error, no una excepción.
- Los estilos son CSS plano, sin Tailwind, en tres archivos: `tokens.css`, `global.css`
  (reset y fundamentos) y `sitio.css` (todo lo demás).

## Estilo de código

- React 19 + TS. Componentes funcionales; hooks reutilizables en `web/src/hooks/`.
- CSS plano, sin Tailwind. Clases en español, con la convención `bloque__elemento` y
  estados con `is-`.
- **El código no lleva comentarios.** El porqué de una decisión va a `docs/` o al
  mensaje del commit; el código dice qué hace y el nombre de una constante hace el
  trabajo que haría el comentario. La única excepción es el aviso que evita una
  regresión concreta: un acoplamiento invisible desde el archivo que se está editando,
  o un valor que alguien "arreglaría" reintroduciendo un problema medido.
- Commits en **español**.
- Animaciones: siempre con rama `prefers-reduced-motion`. Decorativo → `aria-hidden` +
  texto real en un elemento `.sr-only`.
- Movimiento: la animación se **activa** dentro de `@media (prefers-reduced-motion:
  no-preference)`, regla por regla, en vez de declararla y anularla después. No hay un
  bloque global de `0.01ms`: hace más bruscas algunas animaciones y apaga también las
  transiciones de color, que no son movimiento. Lo que late o pulsa en bucle se limita a
  3 iteraciones.
- Overlays: `<dialog>` nativo. Modal con `showModal()` y `closedby="any"` (más el
  respaldo por posición del puntero donde no existe), sin `role`, `aria-modal`, trampa de
  foco ni bloqueo de `overflow` en `body`: el bloqueo del fondo lo hace
  `overscroll-behavior: contain` en `dialog:modal` y `::backdrop`.
- Fuentes: solo el subconjunto latino, servido desde `web/public/fonts/` con nombre fijo
  y declarado en `styles/fonts.css`: Inter, Inter Tight y JetBrains Mono. Inter e Inter
  Tight van precargadas en `index.html`.
  Nada de importar `@fontsource-variable/*` desde el código: arrastra los 16 subconjuntos
  y les pone hash, y así no se pueden precargar.

## Diagramas

Los diagramas de los tres casos y de «Más trabajo» son componentes SVG en
`web/src/page/sitio/` (`DiagramaFirma`, `DiagramaNormalizacion`, `DiagramaReglas`,
`DiagramaFlujo`). Sus textos salen del bloque `site` de `profile.*.ts`, en los dos
idiomas. Al cambiar un texto o una caja hay que comprobar que ninguna chispa cruza una
caja con texto en ningún paso ni idioma.

## Git

- Commits en español, descriptivos. Terminar con:
  `Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>`.
- Deploy fixes → directo a `main`. Diseño/código → rama + PR con confirmación del usuario.

## Mantener esta documentación

Al hacer un cambio estructural (nuevo componente, efecto, dependencia, ajuste de deploy),
actualizar el doc correspondiente en `docs/` y, si cambia algo invariante, `CLAUDE.md`.
El objetivo es no tener que releer todo el código: estos docs son la fuente de contexto.
