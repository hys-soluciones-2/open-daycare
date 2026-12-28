<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

> The three blocks above are written by `next dev` — never delete them; commit `AGENTS.md` with your work.

## Commands

- `npm run dev` (Turbopack), `npm run build`, `npm run start`, `npm run lint` (ESLint 10 flat config, lints the whole repo).
- There is **no test or typecheck script, no CI, no formatter**. Verification order: `npm run lint` → `npx tsc --noEmit` → `npm run build` (build also typechecks).

## Stack quirks

- Next.js 16.5.3 + React 19.3.1, App Router only (`app/`), single package — no monorepo. Path alias `@/*` → repo root (`tsconfig.json`).
- Next 16 differs from your training data (see block above); bundled docs live in `node_modules/next/dist/docs/` (`index.md`, `llms.txt`, `app/`, `architecture/`). Example: the generated `app/layout.tsx` uses the global `LayoutProps<"/">` type.
- Tailwind CSS 4 is CSS-first: `@import "tailwindcss"` in `app/globals.css`, wired via the Turbopack loader rule in `next.config.ts`. There is no `tailwind.config`/`postcss.config` — don't add one.
- `next.config.ts` enables `cacheComponents` and `partialPrefetching` — caching/fetch semantics differ from classic Next; confirm behavior in the bundled docs instead of assuming.
- `experimental.agentFeedback: true` is what maintains the blocks in this file.

## UI references (design source of truth)

- `references/pantallas/*.dc.html` — standalone HTML prototypes of every screen (Spanish copy, Fredoka/Nunito fonts, `support.js` helper). `references/screenshots/*.png` plus root `home.png`/`home2.png` show the target visuals.
- Build screens to match these prototypes, not the create-next-app starter. UI text and specs are written in Spanish — match the existing language.

## MCPs

- Playwright Screenshots y cualquier cosa relacionada a Playwright tiene que estar en la carpeta .playwright-mcp.

- Context7 Usaremos este MCP para traer la documentacion actualizada del framework.

## Skills

- Spec-driven workflow installed at `.agents/skills/spec` and `.agents/skills/spec-impl` (pinned in `skills-lock.json`): large features start with a spec saved to `specs/` (folder doesn't exist yet) before any code is written.

## Spec Driven Development -Skills

- /spec Usaremos esta habilidad para crear las especificaciones.
- /spec-impl Usaremos esta habilidad para hacer la implementacion de las especificaciones.

## Agentes

- `spec-verifier` — definido en `.opencode/agents/spec-verifier.md` (`mode: all`, modelo `opencode/mimo-v2.6-flash-free`). Verifica, corrige y marca los `## Acceptance criteria` de un spec de `specs/`, en dos frentes:
  - **Código:** `npm run lint` → `npx tsc --noEmit` → `npm run build`, más interacciones y capturas con Playwright (siempre guardadas en `.playwright-mcp/`) comparadas contra `references/screenshots/*.png` y los prototipos `references/pantallas/*.dc.html`.
  - **Spec:** corrige criterios mal redactados o inviables y marca `- [x]` / `- [ ]` con evidencia. Consulta Context7 para cualquier criterio relacionado con Next.js. No hace commits.

### Comando / forma de invocar spec-verifier

- En el TUI: `/agents` → seleccionar `spec-verifier` (atajos: `Shift+Tab` para ciclar agentes, o `Ctrl+X` luego `A`).
- Como subagente desde el agente principal: pídelo por su ID, por ejemplo `Usa el subagente spec-verifier para verificar specs/01-feed-home.md`.
- Ejecutarlo directamente contra un spec: pasarle el path como argumento (si no se lo pasas, pregunta cuál de `specs/` verificar; nunca adivina).

## Reglas de codigo

- Usar codigo limpio, nombres, funciones, variables, etc en ingles.
