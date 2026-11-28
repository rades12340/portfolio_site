# Portfolio site

Next.js 15 (App Router) + React 19, CSS Modules, no UI library. Package manager: pnpm.

- Dev: `pnpm dev` · Build: `pnpm build` · Lint: `pnpm lint`
- Content (bio, skills, projects) lives in `src/data.ts`, not in JSX.

## Design system

Live style guide: `/design` (has a dark/light theme toggle).

**Tokens:** `src/styles/tokens.css`, imported once by `src/app/globals.css`.
- Two tiers. Primitives (`--gray-950`, `--blue-400`, `--space-4`) and semantic tokens (`--color-text`, `--color-accent`, `--color-surface-glass`).
- Components and pages use **semantic** color tokens only. Never reference color primitives outside `tokens.css`.
- **No raw hex/rgb values outside `tokens.css`.** Need a new color? Add a primitive and a semantic token, plus a `[data-theme="light"]` value.
- Use `--space-*`, `--radius-*`, `--font-size-*` and `--duration-*` instead of magic numbers.
- Dark is the default theme. Light is opt-in via `data-theme="light"`.

**Components:** `src/components/ui`, imported from `@/components/ui`.
- `Button` (`variant` primary|secondary, `size` md|sm; renders `<a>` when given `href`)
- `Card` (+ `Card.Media`, `Card.Body`; `interactive` lifts on hover)
- `Heading` (`as` sets the semantic level, `size` display|section|card sets the look), `Highlight`
- `Section` (max-width container, section padding, optional `title`, `centered`)
- `Stat` (`value`, `label`, `size` sm|lg) inside `StatGroup` (a `<dl>` with equal-width columns)
- `Tag` (accent|neutral), `TagList` (`gap` sm|md)
- `Text` (lead|body|muted, `clamp` 1–3)

**Rules:**
- Reuse a `ui` component before writing new markup. Extend it with a variant before creating a near-duplicate.
- Each component has its own folder with a `.module.css` file. Add new ones to `ui/index.ts` and showcase every variant on `/design`.
- Page-specific layout (grids, hero) goes in that page's `page.module.css`. Visual styling goes in components.
- Keyframes used by a CSS Module must be defined in that same module (Next scopes animation names).
- Don't write `*/` inside CSS comments (e.g. glob paths like `**/`). It ends the comment and breaks the build.
