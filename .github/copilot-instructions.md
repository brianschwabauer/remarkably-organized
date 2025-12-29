# Remarkably Organized - Copilot Instructions

## Overview
Web app for generating customizable PDF planners for e-ink tablets (like Remarkable 2). Built with SvelteKit 2 + Svelte 5 runes, generates printable PDFs via Chrome's print-to-PDF.

## Architecture

### State Management (Svelte 5 Runes)
- **All state uses Svelte 5 runes** (`$state`, `$derived`, `$effect`) - never use old `$:` reactive statements
- `PlannerSettings` class in [planner-settings.svelte.ts](../src/lib/state/planner-settings.svelte.ts) is the single source of truth
  - Nested class structure with reactive properties (e.g., `settings.design.font`, `settings.date.start`)
  - Computed timeframes (`years`, `months`, `weeks`, `days`) auto-derive from date range
  - Settings serialize/deserialize to URL params for shareability
- Toast notifications use global state in [toast.state.svelte.ts](../src/lib/components/toast.state.svelte.ts)

### Page Generation
- Timeframe types (`Year`, `Quarter`, `Month`, `Week`, `Day`) extend base `Timeframe` interface with progressive specificity
- `PageTemplate` union type defines 30+ page layouts (grid, dotted, lined, calendars, agendas, habits)
- Components in [planner/](../src/routes/planner/) render pages based on template type (see [Page.svelte](../src/lib/components/Page.svelte) switch)
- Collections allow custom page groups (notes, goals) with configurable templates

### Date Handling
- **All dates are UTC** - use `getUTCDate()` helper, never local Date methods
- Week calculations in [date.helper.ts](../src/lib/helpers/date.helper.ts) handle week-starts-on-Sunday vs Monday
- Week numbering: `weekSinceYear` vs `weekSinceMonth` - check settings for which to display

### Print/PDF System
- Uses `@media print` + `@page` CSS for PDF generation via Chrome
- High-res mode available via `?highres` param
- Lazy loading: pages only render when `loadPages` state is true (help modal closed)
- SCSS aspect ratio/sizing calculated for e-ink tablet dimensions (702px width default)

## Key Workflows

### Development
```bash
pnpm dev       # localhost:5173 with HMR
pnpm build     # production build
pnpm check     # type checking
pnpm format    # Prettier formatting
```

### Adding Page Templates
1. Add type to `PageTemplate` union in [collection.ts](../src/lib/state/collection.ts)
2. Create component in [lib/components/](../src/lib/components/)
3. Add switch case in [Page.svelte](../src/lib/components/Page.svelte)
4. Update `pageTemplates` array in [planner/+page.svelte](../src/routes/planner/+page.svelte)

## Conventions

### Styling
- SCSS with auto-imported `_variables.scss` via Vite config
- CSS custom properties for theming (see [global.scss](../src/lib/styles/global.scss))
- Print-specific styles hidden via `@media print` for UI controls

### Icons
- `unplugin-icons` with `~icons/` imports (e.g., `~icons/fa/cog`)
- Auto-compiled to Svelte components

### Calendar Integration
- iCal.js parses ICS feeds via [api/calendar/+server.ts](../src/routes/api/calendar/+server.ts)
- Events stored as `{ start: number, duration?: number, name: string }` (timestamps in seconds)

### File Organization
- `/routes/planner/` - Main planner UI and page components
- `/lib/state/` - Reactive state classes (.svelte.ts for runes)
- `/lib/helpers/` - Pure utility functions
- `/lib/components/` - Reusable Svelte components

## Important Patterns

### Timeframe Navigation
- SideNav/TopNav links use timeframe IDs (`year-month-day` format)
- `settings.{timeframe}Page.sideNavDisplay` controls which links show in nav

### Settings URL Sync
- `settings.edits` tracks changes from defaults
- `$effect` in [+page.svelte](../src/routes/planner/+page.svelte) syncs to `?settings=` param
- Load settings in [+page.ts](../src/routes/planner/+page.ts) from URL on page load

### Reactive Derivations
- Use `$derived` for computed values (not `$effect` unless side effects needed)
- Timeframe lists auto-recompute when date range changes
