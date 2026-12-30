# SPEC 03 — Pantallas Login `/login` y Activar cuenta `/activate-account`

> **Status:** Aprobado
> **Depends on:** SPEC 01
> **Date:** 2026-12-30
> **Objective:** Replicar fielmente los prototipos `references/pantallas/login.dc.html` y `references/pantallas/activar-cuenta.dc.html` como las rutas `/login` y `/activate-account`, sin el selector de rol de login y con navegación solo hacia rutas existentes.

## Scope

**In:**

- Crear la ruta `/login` (pantalla de inicio de sesión) y la ruta `/activate-account` (activación de cuenta por invitación).
- Rutas en **inglés**; el **texto visible** en español verbatim de los prototipos (misma convención que los specs 01 y 02).
- **Quitar el bloque "INGRESO COMO" (Personal / Familia) del login.** Decisión del usuario: no se usa el selector de rol.
- Panel hero izquierdo del login (logo OpenDayCare, título, párrafo, "🌿 Guardería Sala Soles", círculos decorativos).
- Formulario de login: EMAIL con valor por defecto `caro@opendaycare.com`, CONTRASEÑA, "¿Olvidaste tu contraseña?" **solo visual** (sin href), botón "Iniciar sesión" que navega a `/`, y link "Activá tu cuenta" que navega a `/activate-account`.
- Pantalla de activación: card de invitación ("Te invitaron a seguir a Mateo · Sala Soles"), formulario con CÓDIGO `7K4P9`, EMAIL `lucia.fernandez@gmail.com`, CREAR CONTRASEÑA, checkbox de autorización **marcada por defecto**, botón "Activar mi cuenta" que navega a `/`, y link "Iniciar sesión" que navega a `/login`.
- Inputs con valores por defecto replicados tal cual se ven en los prototipos: sin estado controlado, sin handlers de validación (decisión del usuario).
- Traducir los estilos inline de los prototipos a clases Tailwind con valores arbitrarios (misma técnica que specs anteriores).
- Descomponer ambas pantallas en componentes bajo `app/_components/auth/`.
- Responsive: en `/login` el panel hero se oculta por debajo de 1024px y el formulario queda centrado; en `/activate-account` el contenido se apila de forma natural (ya es una columna de max 440px).
- El link existente `href="/login"` de `app/_components/shared/Sidebar.tsx` deja de apuntar a un 404.

**Out of scope (for future specs):**

- Autenticación real, validación de credenciales, sesiones.
- Recuperación de contraseña ("¿Olvidaste tu contraseña?" queda sin href).
- Flujo real de invitación: validar el código, generar códigos, enviar emails.
- La pantalla de feed de familia (`/familia-feed`); el botón "Iniciar sesión" y "Activar mi cuenta" apuntan a `/` por ahora.
- Pantallas futuras enlazadas que hoy dan 404.
- Persistencia de cualquier tipo (localStorage, cookies, base de datos).
- Registro de cuenta sin invitación.
- Modo oscuro.

## Data model

Este feature agrega una estructura mínima en `app/_data/`. Convención del proyecto: identificadores en **inglés**, textos visibles en **español**.

```ts
// app/_data/types.ts — additiones
export interface Invitation {
    code: string; // "7K4P9" — valor por defecto del input de código
    email: string; // "lucia.fernandez@gmail.com"
    childName: string; // "Mateo" (visible: "Mateo · Sala Soles")
    room: string; // "Soles"
    initial: string; // "M"
    avatarColor: string; // "#A9D9E8"
    avatarTextColor: string; // "#1F7A93"
}
```

```ts
// app/_data/mock.ts — additiones
export const invitation: Invitation = {
    /* code: "7K4P9", email, childName: "Mateo", room: "Soles",
       initial: "M", avatarColor: "#A9D9E8", avatarTextColor: "#1F7A93" */
};
```

Notas:

- El email por defecto del login (`caro@opendaycare.com`) es un valor fijo de UI, no data: va como `defaultValue` en el componente, sin agregar estructura al mock.
- La card de invitación reutiliza los mismos valores que el niño "Mateo" del spec 02, pero se declara aparte (`invitation`) porque es data de flujo de activación, no de la lista de niños.

## Implementation plan

1. Agregar `Invitation` a `app/_data/types.ts` y `invitation` a `app/_data/mock.ts`. Sistema funcional: `npx tsc --noEmit` pasa y `/` y `/kids` siguen renderizando igual.
2. Crear `app/_components/auth/AuthBrandPanel.tsx`: panel hero con gradiente `#F6A98E → #EC7E62`, logo en caja `rgba(255,255,255,.22)`, h1 "El día de cada niño,<br>compartido con su familia.", párrafo y footer "🌿 Guardería Sala Soles", más los 2 círculos decorativos. Verificación: componente renderizado con sus estilos.
3. Crear `app/_components/auth/LoginForm.tsx`: h2 "Iniciar sesión", subtítulo, labels EMAIL/CONTRASEÑA, inputs con `defaultValue` (email `caro@opendaycare.com`, password vacío con placeholder `••••••••`), "¿Olvidaste tu contraseña?" como span sin href, botón "Iniciar sesión" → `/` y párrafo con link "Activá tu cuenta" → `/activate-account`. **Sin bloque de roles.** Verificación: componente renderizado.
4. Crear `app/login/page.tsx`: grid `1.05fr / 1fr` a ancho completo que compone `AuthBrandPanel` + `LoginForm`. Verificación: `/login` a 1280px se ve idéntica a `login.dc.html` **sin la fila "INGRESO COMO"**.
5. Crear `app/_components/auth/InvitationCard.tsx` (avatar circular con `invitation.initial` y colores, "Te invitaron a seguir a", "Mateo · Sala Soles") y `app/_components/auth/ActivateForm.tsx` (h1 "Bienvenida a OpenDayCare", párrafo, inputs con `defaultValue` de `invitation`, checkbox marcada con estilo `#FBF1D6`/`#5FB97E`, botón "Activar mi cuenta" → `/`, link "Iniciar sesión" → `/login`). Verificación: cada componente con la mock.
6. Crear `app/activate-account/page.tsx`: contenedor centrado `max-width:440px` que compone `InvitationCard` + `ActivateForm` con el logo de cabecera. Verificación: `/activate-account` a 1280px idéntica a `activar-cuenta.dc.html`.
7. Responsive: `/login` oculta `AuthBrandPanel` por debajo de 1024px y centra el formulario; `/activate-account` reduce el padding de 40px a 20px en móvil. Verificación: `/login` y `/activate-account` a 375px, 768px y 1280px sin overflow horizontal.
8. Verificación final: `npm run lint` → `npx tsc --noEmit` → `npm run build` y comparación visual lado a lado con ambos prototipos (capturas en `.playwright-mcp/`).

## Acceptance criteria

- [ ] `/login` renderiza la pantalla de login sin 404 ni plantilla; el link del Sidebar `href="/login"` ya no da 404.
- [ ] `/login` NO muestra el bloque "INGRESO COMO" ni los botones Personal / Familia.
- [ ] `/login` muestra el panel hero con logo OpenDayCare, el h1 exacto, el párrafo y "🌿 Guardería Sala Soles".
- [ ] El input de email tiene por defecto `caro@opendaycare.com` y el de password el placeholder `••••••••`.
- [ ] "¿Olvidaste tu contraseña?" se renderiza en `#C5503A` y no navega a ningún lado (sin href).
- [ ] El botón "Iniciar sesión" navega a `/` y el feed del spec 01 se muestra sin regresiones.
- [ ] El link "Activá tu cuenta" navega a `/activate-account`.
- [ ] `/activate-account` renderiza la pantalla de activación sin 404.
- [ ] La card de invitación muestra avatar "M" en `#A9D9E8`/`#1F7A93`, "Te invitaron a seguir a" y "Mateo · Sala Soles".
- [ ] El formulario muestra CÓDIGO `7K4P9` (estilo Fredoka, letter-spacing 3px), EMAIL `lucia.fernandez@gmail.com` y CREAR CONTRASEÑA con los valores por defecto del prototipo.
- [ ] El checkbox de autorización aparece marcado por defecto y se puede desmarcar/marcar al hacer clic.
- [ ] El botón "Activar mi cuenta" navega a `/`.
- [ ] El link "Iniciar sesión" de la pantalla de activación navega a `/login`.
- [ ] A 375px no hay scroll horizontal en ninguna de las dos pantallas; en `/login` el panel hero está oculto y el formulario está centrado.
- [ ] A ≥1024px `/login` muestra las dos columnas (hero + formulario) como el prototipo.
- [ ] `npm run lint`, `npx tsc --noEmit` y `npm run build` pasan sin errores.

## Decisions

- **Sí:** rutas `/login` y `/activate-account` en inglés. Misma convención que `/kids` (rutas en inglés, texto visible en español).
- **No:** selector de rol Personal / Familia en el login. Decisión del usuario: "no ocupamos la opción de personal o familia".
- **Sí:** botón "Iniciar sesión" → `/`. Decisión del usuario: única pantalla tipo feed existente; no se crea `/familia-feed` en este spec.
- **Sí:** botón "Activar mi cuenta" → `/`. Decisión del usuario (confirmada en la aclaración): el prototipo apuntaba a `familia-feed.dc.html`, que no existe.
- **Sí:** link "Activá tu cuenta" (login) → `/activate-account` e "Iniciar sesión" (activación) → `/login`. Navegación cruzada entre las dos pantallas nuevas, confirmada por el usuario.
- **No:** href en "¿Olvidaste tu contraseña?". Decisión del usuario: por ahora solo visual; cuando exista la pantalla de recuperación va en su propio spec.
- **Sí:** inputs con `defaultValue` sin estado controlado ni validación. Decisión del usuario: "replicar tal cual se ve"; no hay lógica de negocio en este spec.
- **Sí:** estructura `Invitation` en `_data` en lugar de valores hardcodeados en el componente. Misma razón que specs 01/02: al llegar el backend solo cambia la fuente de datos.
- **Sí:** email por defecto del login como `defaultValue` literal en `LoginForm`. Es un valor de UI precargado, no data que se comparta entre pantallas.
- **No:** mantener el panel hero del login en anchuras menores. El prototipo define `grid-template-columns:1.05fr 1fr` sin breakpoint; por debajo de 1024px esas dos columnas dejan el formulario inutilizable, así que el hero se oculta y el formulario se centra.
- **Sí:** carpetas de componentes `auth/` en inglés. Convención de carpetas en inglés de los specs 01/02 (`shared/`, `home/`, `kids/`, `profile/`).
- **Sí:** sin Sidebar en estas dos pantallas. Ambos prototipos son pantallas full-screen de autenticación, sin navegación de la app.

## Risks

| Riesgo                                                                           | Mitigación                                                                                             |
| -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Diferencias visuales al traducir estilos inline a Tailwind                       | Comparación lado a lado con ambos prototipos en el paso 8; ajustar valores arbitrarios hasta el match. |
| El grid de 2 columnas del login se rompe en anchos medios                        | Ocultar el hero <1024px (paso 7); verificar a 375px, 768px y 1280px.                                   |
| El link `/login` del Sidebar se creó apuntando a un 404 y queda algo desalineado | Criterio explícito en la checklist: verificar el Sidebar tras crear la ruta.                           |

## What is **not** in this spec

- Autenticación real, validación de credenciales y sesiones.
- Recuperación de contraseña (link sin href).
- Flujo real de invitación (validar código, generar códigos, enviar emails).
- La pantalla de feed de familia (`/familia-feed`).
- Persistencia de cualquier tipo.
- Registro sin invitación.
- Modo oscuro.

Cada uno de esos, si llega, va en su propio spec.
