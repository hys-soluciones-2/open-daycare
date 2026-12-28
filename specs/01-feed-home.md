# SPEC 01 — Pantalla Feed como home `/`

> **Status:** Implementado
> **Depends on:** —
> **Date:** 2026-12-28
> **Objective:** Replicar fielmente el prototipo `references/pantallas/feed.dc.html` como pantalla home `/` de la app, con data ficticia, componentes descompuestos y diseño responsive.

## Scope

**In:**

- Reemplazar el contenido actual de `app/page.tsx` (plantilla create-next-app) por el feed del prototipo.
- Traducir los estilos inline del prototipo a clases Tailwind usando los valores de color más parecidos posibles.
- Cargar las fuentes Fredoka y Nunito con los `<link>` de Google Fonts tal como vienen en el prototipo, embebidos en `app/layout.tsx`.
- Descomponer la pantalla en componentes bajo `app/_components/` con subcarpetas por contenido (`shared/`, `home/`).
- Data ficticia en `app/_data/mock.ts` con tipos en `app/_data/types.ts`.
- Layout desktop fiel al prototipo: sidebar fijo de 248px con `height:100vh` y main con scroll propio.
- Layout responsive: en pantallas chicas el sidebar se convierte en menú de hamburguesa que lo abre como drawer superpuesto (overlay).
- Título y metadata de la página ("OpenDayCare").

**Out of scope (for future specs):**

- Autenticación, login real y cierre de sesión.
- Base de datos o persistencia de cualquier tipo.
- Interacción real de likes/comentarios: los contadores son texto fijo de la mock.
- Pantallas enlazadas que aún no existen (`/ninos`, `/avisos`, `/mi-cuenta`, `/crear-publicacion`, `/detalle-publicacion`, `/foto`, `/login`): se crean los hrefs correctos y hoy devuelven 404.
- Edición real de publicaciones ("Editar" solo enlaza a `/crear-publicacion`).
- Subida real de fotos.
- Modo oscuro.

## Data model

Este feature introduce estructuras nuevas en `app/_data/`:

Convención de código: todos los identificadores (tipos, campos, variables, funciones) van en **inglés**. Los strings que se ven en pantalla van en **español** (copiados verbatim del prototipo).

```ts
// app/_data/types.ts
export type PostType = "achievement" | "activity" | "announcement";

export interface Post {
    id: string;
    type: PostType;
    author: string; // "Mateo" o "Anuncio general" (texto visible)
    avatarInitial: string; // "M" — empty when the post shows an icon instead (announcement)
    time: string; // "14:20"
    publishedBy: string; // "publicado por vos" (texto visible)
    audience: string; // "Para: familia de Mateo" (texto visible)
    text: string;
    photo?: { alt: string }; // only activity posts with an image
    likes: number;
    comments: number;
}

export interface CurrentUser {
    name: string; // "Caro Giménez"
    initial: string; // "C"
    role: string; // "Maestra · Soles"
}

export interface Classroom {
    name: string; // "Sala Soles"
    childrenCount: number; // 12
}
```

```ts
// app/_data/mock.ts
export const currentUser: CurrentUser = {
    /* Caro Giménez */
};
export const classroom: Classroom = {
    /* Sala Soles, 12 niños */
};
export const posts: Post[] = [
    /* logro de Mateo, actividad con foto de Mateo, anuncio general — textos exactos del prototipo */
];
```

El badge visual muestra "LOGRO"/"ACTIVIDAD"/"ANUNCIO" en español; el `type` del post es `"achievement"`/`"activity"`/`"announcement"`.

## Implementation plan

1. Crear `app/_data/types.ts` y `app/_data/mock.ts` con las estructuras anteriores y los 3 posts del prototipo. Sistema funcional: `npx tsc --noEmit` pasa.
2. Actualizar `app/layout.tsx`: agregar los `<link>` de preconnect + stylesheet de Google Fonts (Fredoka, Nunito) en el `<head>`, poner `lang="es"`, metadata `title: "OpenDayCare"` y estilos base del prototipo en `app/globals.css` (body con `font-family:'Nunito'`, `background:#F6ECDF`, `color:#3F362E`, scrollbar, `box-sizing`). Sistema funcional: `npm run build` pasa.
3. Crear `app/_components/shared/Sidebar.tsx`: aside desktop de 248px (logo, botón "Nueva publicación", nav con item activo "Feed", bloque de usuario inferior) + header móvil con botón hamburguesa y drawer overlay con el mismo contenido. Se le pasan `currentUser` y `classroom` por props. Se verifica en el navegador a ancho desktop y a ancho móvil.
4. Crear los componentes de la columna central en `app/_components/home/`: `FeedHeader.tsx` (kicker + "Buenas, Caro" + "12 niños · martes 17 jun"), `ComposerCard.tsx` (card "Compartí un momento…"), `SectionTitle.tsx` (PUBLICADO HOY + línea) y `PostCard.tsx` (header con avatar/badge por tipo `achievement|activity|announcement`, "Para:", texto, foto opcional, footer con likes/comentarios/Editar). Se verifica cada uno renderizado con la mock.
5. Componer `app/page.tsx`: layout flex con `Sidebar` y el main (`max-width:760px`, padding del prototipo) que renderiza `FeedHeader`, `ComposerCard`, `SectionTitle` y el map de `posts` a `PostCard`. Verificación: la pantalla `/` en desktop se ve idéntica al prototipo.
6. Ajustar responsive: breakpoint del drawer en 1024px (sidebar visible ≥1024px, hamburguesa <1024px), scroll propio del main solo ≥1024px, paddings del main reducidos en móvil. Verificación: `/` a 375px, 768px y 1280px sin overflow horizontal ni elementos cortados.
7. Verificación final: `npm run lint` → `npx tsc --noEmit` → `npm run build` y comparación visual lado a lado con `references/pantallas/feed.dc.html`.

## Acceptance criteria

- [x] `/` renderiza el feed y ya no muestra la plantilla de create-next-app.
- [x] Las fuentes Fredoka y Nunito se cargan con los `<link>` del prototipo y se ven aplicadas (títulos en Fredoka, resto en Nunito).
- [x] El sidebar desktop tiene 248px, fondo `#FFFDF9`, es sticky y mide 100vh con scroll solo en el main.
- [x] El item "Feed" del nav tiene el estado activo (fondo `#FBE3D8`, texto `#D9583C`) y los otros 3 items el estado inactivo.
- [x] Se renderizan los 3 posts de la mock con sus badges correctos: LOGRO (verde), ACTIVIDAD (celeste), ANUNCIO (azul).
- [x] El post de actividad muestra el bloque de foto con borde dashed y su leyenda.
- [x] Los contadores de likes y comentarios muestran los valores de la mock (3/1, 5/2, 8/0).
- [x] Todos los enlaces apuntan a las rutas futuras (`/crear-publicacion`, `/ninos`, `/avisos`, `/mi-cuenta`, `/detalle-publicacion`, `/login`, `/foto`).
- [x] A 375px no hay scroll horizontal y el contenido no se corta.
- [x] A 375px el sidebar no está visible y aparece el botón hamburguesa.
- [x] Al tocar hamburguesa a 375px se abre el drawer superpuesto con el menú completo; al tocar el overlay o un item se cierra.
- [x] A ≥1024px el sidebar fijo está visible y el hamburguesa no.
- [x] `npm run lint`, `npx tsc --noEmit` y `npm run build` pasan sin errores.

## Decisions

- **Sí:** hrefs a rutas reales de Next (`/ninos`, etc.) aunque hoy den 404. Son las rutas futuras; no habrá que retocar los links después.
- **No:** `href="#"` en los enlaces. Rompe la intención de navegación y hay que cambiarlo luego.
- **Sí:** `<link>` de Google Fonts en `layout.tsx` en lugar de `next/font/google`. Decisión del usuario: misma mecánica que el prototipo.
- **Sí:** Tailwind con valores arbitrarios (`bg-[#FFFDF9]`) y tokens en `@theme` para la paleta principal. Se pidió lo más parecido posible al prototipo; Tailwind lo permite sin perder mantenibilidad.
- **No:** estilos inline copiados tal cual. Iguales visualmente pero difíciles de mantener.
- **Sí:** data mock en `app/_data/` (`types.ts` + `mock.ts`). Decisión del usuario; al llegar la base de datos solo cambia la fuente de datos.
- **No:** data mock en `app/feed/`. La data es compartida por futuras pantallas (ninos, avisos, etc.).
- **Sí:** descomposición en `app/_components/` con subcarpetas `shared/` (reutilizables: Sidebar) y `home/` (propios del feed: FeedHeader, ComposerCard, SectionTitle, PostCard). Decisión del usuario.
- **Sí:** hamburguesa + drawer overlay para móvil. Decisión del usuario; conserva la identidad visual del prototipo.
- **No:** barra de navegación inferior estilo app. Descartada por el usuario.
- **Sí:** scroll propio del main y sidebar 100vh solo ≥1024px; en móvil el scroll es el de la página. Acordado con el usuario.
- **Sí:** interacciones estáticas (likes, comentarios, Editar) sobre datos de la mock. No hay backend en este feature.

## Risks

| Risk                                                                  | Mitigation                                                                                         |
| --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| El `<link>` de Google Fonts bloquea el render si no carga (red lenta) | `preconnect` ya incluido en el prototipo; fallback `system-ui` en el `font-family`.                |
| El drawer móvil tapa contenido o no cierra bien                       | Cerrar con click en overlay y con `Escape`; verificar a 375px en el paso 6.                        |
| Diferencias visuales sutiles al traducir estilos inline a Tailwind    | Comparación lado a lado con el prototipo en el paso 7; ajustar valores arbitrarios hasta el match. |

## What is **not** in this spec

- Autenticación y sesiones.
- Base de datos o persistencia.
- Crear las pantallas enlazadas (`/ninos`, `/avisos`, `/mi-cuenta`, `/crear-publicacion`, `/detalle-publicacion`, `/foto`, `/login`).
- Interacción real de likes, comentarios y edición.
- Subida real de fotos.

Cada uno de esos, si llega, va en su propio spec.
