# SPEC 02 — Pantallas Kids `/kids` y Perfil del niño `/kids/[id]`

> **Status:** Implemented
> **Depends on:** SPEC 01
> **Date:** 2026-12-29
> **Objective:** Replicar fielmente los prototipos `references/pantallas/ninos.dc.html` y `references/pantallas/perfil-nino.dc.html` como las pantallas `/kids` y `/kids/[id]`, con data ficticia, componentes descompuestos y el mismo patrón responsive del spec 01, sin lógica de negocio.

## Scope

**In:**

- Crear la ruta `/kids` (lista de niños) y la ruta dinámica `/kids/[id]` (ficha del niño) siguiendo los prototipos.
- Rutas en **inglés** para mantener el protocolo internacional; el **texto visible** sigue en español tal cual los prototipos (decisión del usuario).
- Traducir los estilos inline de los prototipos a clases Tailwind con los valores del spec 01 (tokens `@theme` + valores arbitrarios).
- Extender `app/_data/types.ts` y `app/_data/mock.ts` con los tipos `Child` y `Parent` y la lista de 8 niños del prototipo.
- Descomponer ambas pantallas en componentes bajo `app/_components/kids/` y `app/_components/profile/`.
- Modificar `app/_components/shared/Sidebar.tsx` en dos puntos: el href del item "Niños" pasa de `/ninos` a `/kids`, y el item activo deja de estar hardcodeado para recibir una prop `activeItem`. `app/page.tsx` pasa `activeItem="/"`.
- El buscador "Buscar niño…" se renderiza pero es **solo visual** (no filtra).
- Layout responsive con el mismo patrón que el spec 01: sidebar fijo ≥1024px, hamburguesa + drawer overlay <1024px.
- Grid de la lista: 2 columnas ≥768px, 1 columna <768px. En el perfil, la columna lateral se apila debajo del contenido principal cuando no entra (comportamiento natural del `flex-wrap` del prototipo).
- Hrefs a las rutas futuras en inglés, que hoy devuelven 404: `/kids/new` (agregar niño), `/day-summary` (resumen del día), `/link-parent` (vincular padre).

**Out of scope (for future specs):**

- Filtrado real del buscador.
- Editar niño real (`/kids/new` solo enlaza), vincular padre real, resumen del día.
- Autenticación, base de datos o persistencia.
- Traducir al inglés el texto visible de las pantallas (quedan en español por decisión del usuario).
- Traducir rutas de otras pantallas (`/avisos`, `/mi-cuenta`, `/crear-publicacion`, `/login`) o las del spec 01.
- Modo oscuro.

## Data model

Este feature extiende las estructuras de `app/_data/`. Convención del spec 01: identificadores en **inglés**, textos visibles en **español** (verbatim del prototipo).

```ts
// app/_data/types.ts — additiones
export type ParentStatus = "active" | "pending";

export interface Parent {
    id: string;
    name: string; // "Lucía Fernández"
    initial: string; // "L"
    avatarColor: string; // "#C9B6E8"
    relationLabel: string; // visible: "Mamá · activa" / "Papá · invitación enviada"
    status: ParentStatus; // badge "ACTIVA" (#CFEBD8/#3E9B6C) o "PENDIENTE" (#F7E7A6/#9A7B1E)
}

export interface Child {
    id: string; // slug de la URL: "mateo-fernandez", "sofia-mendez", …
    name: string; // "Mateo Fernández"
    initial: string; // "M"
    age: string; // "3 años"
    room: string; // "Soles"
    avatarColor: string; // "#A9D9E8"
    avatarTextColor: string; // "#1F7A93"
    parentsSummary: string; // visible: "2 padres vinculados" / "1 padre vinculado" / "sin padres vinculados"
    allergyTag?: string; // badge de tarjeta: "MANÍ" / "LACTOSA" (solo si hay alergia)
    needsParentLink?: boolean; // muestra el badge "VINCULAR" (Valentina, sin padres)
    birthday: string; // "12 mar 2022"
    admission: string; // "feb 2025"
    allergiesNote?: string; // texto del alert de alergias (solo si tiene alergia)
    parents: Parent[]; // coherente con parentsSummary
}
```

```ts
// app/_data/mock.ts — additiones
export const children: Child[] = [
    /* los 8 del prototipo: Mateo Fernández, Sofía Méndez, Benjamín Ruiz,
       Valentina Soto, Tomás Díaz, Emma Castro, Lucas Romero, Olivia Vega —
       con id slug, colores de avatar, tags (MANÍ/LACTOSA/VINCULAR), padres
       y textos exactos del prototipo */
];

export function getChildById(id: string): Child | undefined {
    return children.find((child) => child.id === id);
}
```

Notas:

- Los textos del detalle (fecha, ingreso, alergias, padres) solo existen para Mateo en los prototipo. Los otros 7 niños llevan data plausible de mock coherente con su `parentsSummary` y sus badges.
- Mateo tiene 2 padres: Lucía (active) y Diego (pending). Benjamín 2; Sofía, Tomás, Emma, Lucas, Olivia 1; Valentina 0 (`needsParentLink: true`).
- El contador "8 niños" de la sección se deriva de `children.length`. El `classroom.childrenCount: 12` del feed no se toca.

## Implementation plan

1. Extender `app/_data/types.ts` (`Child`, `Parent`, `ParentStatus`) y `app/_data/mock.ts` (`children` con los 8 registros y `getChildById`). Sistema funcional: `npx tsc --noEmit` pasa y `/` sigue renderizando igual.
2. Modificar `app/_components/shared/Sidebar.tsx`: href del nav "Niños" a `/kids`, y nueva prop `activeItem: "/" | "/kids" | "/avisos" | "/mi-cuenta"` (coincide con el `href` del item) que reemplaza el `active` hardcodeado. Actualizar `app/page.tsx` para pasar `activeItem="/"`. Verificación: `/` se ve idéntica al spec 01 con "Feed" activo.
3. Crear `app/_components/kids/`: `ChildrenPageHeader.tsx` (kicker "GESTIÓN" + h1 "Niños" + botón "Agregar niño"), `ChildrenSearch.tsx` (input visual con icono lupa), `RoomSectionHeader.tsx` ("SALA SOLES" + "8 niños" + línea) y `ChildCard.tsx` (avatar con color por niño, nombre, subtítulo, badge `allergyTag`/`needsParentLink` o chevron). Se verifica cada uno renderizado con la mock.
4. Crear `app/kids/page.tsx`: layout flex con `Sidebar activeItem="/kids"` y main (`max-width:880px`) que compone los 4 componentes con `children`; cada `ChildCard` enlaza a `/kids/${child.id}`. Verificación: `/kids` a ancho desktop se ve idéntica a `ninos.dc.html` (incluye hover de tarjeta: borde `#F2A78E` + `translateY(-2px)`).
5. Crear `app/_components/profile/`: `BackLink.tsx` ("Volver a Niños" → `/kids`), `ProfileHeader.tsx` (avatar 84px + nombre + "3 años · Sala Soles" + botón "Editar"), `AllergyAlert.tsx` (banda `#FBDAD6` con icono alerta), `ProfileInfoCard.tsx` (filas: Fecha de nacimiento / Sala / Ingreso) y `ParentsCard.tsx` (título "PADRES VINCULADOS", lista con badge de estado y link "Vincular otro padre"). Verificación de cada componente con la mock.
6. Crear `app/kids/[id]/page.tsx`: lee el param `id`, lo resuelve con `getChildById`, renderiza `notFound()` si no existe, y compone `BackLink` + dos columnas (principal con `ProfileHeader`, `AllergyAlert`, `ProfileInfoCard`; lateral de 300px con botón "Resumen del día" y `ParentsCard`) con `Sidebar activeItem="/kids"`. Verificación: `/kids/mateo-fernandez` a desktop idéntica a `perfil-nino.dc.html`.
7. Responsive: grid de la lista a 1 columna <768px, columna lateral del perfil se apila (ya lo hace el `flex-wrap`), paddings del main reducidos en móvil, drawer de Sidebar ya existente. Verificación: `/kids` y `/kids/mateo-fernandez` a 375px, 768px y 1280px sin overflow horizontal.
8. Verificación final: `npm run lint` → `npx tsc --noEmit` → `npm run build` y comparación visual lado a lado con ambos prototipos.

## Acceptance criteria

- [x] `/kids` renderiza la lista y `/kids/mateo-fernandez` renderiza la ficha de Mateo; ninguna muestra 404 ni plantilla.
- [x] `/kids/[id]` con un id inexistente (p. ej. `/kids/no-existe`) devuelve 404.
- [x] Ambas pantallas muestran el Sidebar con "Niños" en estado activo (fondo `#FBE3D8`, texto `#D9583C`, font-weight 800) y "Feed" en estado inactivo; el href del item "Niños" es `/kids`.
- [x] `/` sigue mostrando "Feed" activo tras el cambio de `activeItem` (sin regresión del spec 01).
- [x] La cabecera de `/kids` muestra kicker "GESTIÓN", título "Niños" y botón "Agregar niño" que enlaza a `/kids/new`.
- [x] El buscador "Buscar niño…" se renderiza con su icono lupa y placeholder; no filtra (solo visual, por decisión).
- [x] Se renderizan las 8 tarjetas de la mock en grid de 2 columnas, con "SALA SOLES" y "8 niños" sobre la grilla.
- [x] Cada tarjeta muestra avatar con el color correcto de la mock, nombre, subtítulo ("3 años · 2 padres vinculados") y el elemento final según corresponda: badge MANÍ/LACTOSA/VINCULAR o chevron.
- [x] Las tarjetas tienen hover (borde `#F2A78E`, `translateY(-2px)`, transición 0.15s).
- [x] Cada tarjeta enlaza a `/kids/<id-del-niño>` (p. ej. `/kids/sofia-mendez`).
- [x] `/kids/mateo-fernandez` muestra "Volver a Niños" enlazando a `/kids`, el header con avatar 84px, "Mateo Fernández", "3 años · Sala Soles" y botón "Editar" hacia `/kids/new`.
- [x] Se muestra la alerta de alergias con fondo `#FBDAD6`, título "Alergias y notas" y el texto exacto de la mock.
- [x] La card de datos muestra las 3 filas: "12 mar 2022", "Soles", "feb 2025".
- [x] La columna lateral muestra el botón "Resumen del día" (hacia `/day-summary`) y "PADRES VINCULADOS" con Lucía (badge ACTIVA) y Diego (badge PENDIENTE) más el link "Vincular otro padre" hacia `/link-parent`.
- [x] Navegar de `/kids` a un niño y volver con "Volver a Niños" funciona sin 404.
- [x] A 375px no hay scroll horizontal en ninguna de las dos pantallas; el sidebar está oculto y aparece el hamburguesa.
- [x] Al abrir el drawer a 375px el menú completo se ve y "Niños" aparece activo.
- [x] A ≥1024px el sidebar fijo está visible y el hamburguesa no.
- [x] `npm run lint`, `npx tsc --noEmit` y `npm run build` pasan sin errores.

## Decisions

- **Sí:** rutas en inglés (`/kids`, `/kids/[id]`, `/kids/new`, `/day-summary`, `/link-parent`). Decisión del usuario: mantener el protocolo internacional.
- **No:** traducir el texto visible al inglés. Decisión del usuario: los textos siguen en español, verbatim de los prototipos.
- **Sí:** ruta dinámica `/kids/[id]` en lugar de `/perfil-nino` estática. Decisión del usuario (reabre la decisión del borrador anterior): cada tarjeta lleva al id de su niño.
- **Sí:** `notFound()` para ids inexistentes. Comportamiento estándar de Next.js en rutas dinámicas; sin datos dummy ni home alternativo.
- **No:** buscador funcional. Decisión del usuario: "solo interfaces"; el input es visual y no filtra.
- **Sí:** prop `activeItem` en `Sidebar` con valores que coinciden con los `href` del nav. El item activo estaba hardcodeado en el spec 01; con la prop, feed y futuras pantallas reutilizan el mismo componente sin duplicarlo.
- **Sí:** extender `_data` con `Child`/`Parent` + `getChildById`. Misma razón que el spec 01: al llegar el backend solo cambia la fuente.
- **Sí:** data de detalle plausible para los 7 niños que no son Mateo. Los prototipo solo documentan la ficha de Mateo; sin data, abrir otras fichas mostraría campos vacíos.
- **Sí:** responsive idéntico al spec 01 (drawer <1024px, sidebar fijo ≥1024px). Consistencia entre pantallas.
- **Sí:** grid de 2 columnas colapsa a 1 columna <768px. El prototipo no define breakpoints; 768px es el punto donde las tarjetas dejan de caber cómodas.
- **Sí:** "8 niños" se deriva de `children.length`. Evita que el número se desincronice de la lista; `classroom.childrenCount: 12` del feed queda intacto.
- **Sí:** carpetas de componentes `kids/` y `profile/` en inglés. Convención de nombres en inglés del spec 01 (carpetas `shared/`, `home/`).
- **Sí:** hrefs a rutas futuras en inglés aunque hoy den 404. Misma convención que el spec 01.
- **No:** tocar la lógica del feed más allá de pasar `activeItem="/"` en `app/page.tsx`.

## Risks

| Riesgo | Mitigación |
| --- | --- |
| El cambio de `activeItem` y del href rompe el estado activo del feed | Paso 2 verifica `/` antes de continuar; el criterio "Feed activo en `/`" queda en la checklist. |
| Un id mal formado o inexistente rompe la página de detalle | `notFound()` en el paso 6; criterio explícito en la checklist. |
| Diferencias visuales al traducir estilos inline a Tailwind | Comparación lado a lado con ambos prototipos en el paso 8; ajustar valores arbitrarios hasta el match. |
| El layout de 2 columnas del perfil se rompe en anchos medios | El prototipo ya usa `flex-wrap` con `min-width:300px`; verificar a 768px y 1024px en el paso 7. |

## What is **not** in this spec

- Filtrado real del buscador.
- Editar niño, vincular padre, resumen del día: solo hrefs.
- Texto visible en inglés (sigue en español).
- Autenticación, base de datos o persistencia.
- Traducir rutas de otras pantallas (`/avisos`, `/mi-cuenta`, `/crear-publicacion`, `/login`).
- Las pantallas enlazadas que aún no existen (`/kids/new`, `/day-summary`, `/link-parent`, `/avisos`, `/mi-cuenta`, `/crear-publicacion`, `/login`).

Cada uno de esos, si llega, va en su propio spec.
