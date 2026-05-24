# Aurora Solar — Energy Intelligence

A production-quality Next.js port of the standalone Aurora Solar HTML prototype.
Dark-themed energy monitoring dashboard with four pages: Dashboard, Breakdown,
Alerts, and Settings.

## Prerequisites

- Node.js 18.17+ (Node 20 LTS recommended)
- npm 9+ (or pnpm / yarn — pick your poison)

## Setup

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

### Other scripts

| Script              | What it does                              |
| ------------------- | ----------------------------------------- |
| `npm run dev`       | Start the dev server on port 3000         |
| `npm run build`     | Production build                          |
| `npm run start`     | Serve the production build                |
| `npm run typecheck` | Run `tsc --noEmit` for type checking only |
| `npm run lint`      | Run Next.js's ESLint config               |

## Project structure

```
.
├── app/                              # App Router
│   ├── layout.tsx                    # Root <html>/<body>, Geist fonts
│   ├── globals.css                   # Design tokens + ported prototype styles
│   └── (app)/                        # Route group: shared sidebar + topbar shell
│       ├── layout.tsx                # Wraps children in <AppShell/>
│       ├── page.tsx                  # /          → Dashboard
│       ├── breakdown/page.tsx        # /breakdown → Category breakdown + comparison
│       ├── alerts/page.tsx           # /alerts    → 12-row alerts table
│       └── settings/page.tsx         # /settings  → Thresholds, channels, timezone
├── components/
│   ├── AppShell.tsx                  # Holds desktop collapse + mobile drawer state
│   ├── Sidebar.tsx                   # Brand, nav, open-alerts badge, footer mini-card
│   ├── Topbar.tsx                    # Menu, title, breadcrumb, notifications, avatar
│   ├── NotificationsPopover.tsx      # Bell-click popover with 5 most recent alerts
│   ├── AuroraMark.tsx                # Brand SVG logo
│   ├── icons.tsx                     # Lucide-style stroke icon set
│   ├── ui.tsx                        # Card, Badge, Button, Toggle, Select, Sparkline
│   └── charts.tsx                    # Recharts-based AreaChart, GroupedBarChart, DonutChart
├── lib/
│   ├── types.ts                      # TypeScript interfaces for data.json
│   └── data.ts                       # Typed import of /data.json (single source)
├── data.json                         # All page data — edit here to update the UI
├── index.html                        # Original standalone prototype (kept for reference)
├── tailwind.config.ts                # Color palette, fonts, breakpoints
├── postcss.config.mjs
├── next.config.mjs
└── tsconfig.json
```

## Where data comes from

Everything visible in the UI is loaded from [`data.json`](./data.json) via
[`lib/data.ts`](./lib/data.ts), which casts the JSON to the `AuroraData`
type defined in [`lib/types.ts`](./lib/types.ts). No fetches, no API routes,
no database. Edit `data.json` and the UI updates on next render.

| Field                 | Used by                                              |
| --------------------- | ---------------------------------------------------- |
| `summary.*`           | Dashboard 4 stat cards + Breakdown carbon-offset KPI |
| `dailyConsumption[]`  | Dashboard 30-day area chart + sparkline              |
| `categoryBreakdown[]` | Breakdown donut + legend                             |
| `monthComparison[]`   | Breakdown grouped bar chart + detail table           |
| `alerts[]`            | Alerts table + summary tiles + sidebar open-count    |
| `settingsOptions.*`   | Settings threshold buttons, channel toggles, tz menu |

## Styling

- Tailwind handles the color palette and font stack via
  [`tailwind.config.ts`](./tailwind.config.ts).
- The intricate prototype styling (card-glow mask, sidebar gradients,
  badge color combos, hover transitions) lives in
  [`app/globals.css`](./app/globals.css), built around the exact CSS
  variables from the original prototype.
- Geist Sans + Geist Mono via the [`geist`](https://www.npmjs.com/package/geist) package.

## Responsive

| Breakpoint   | Behavior                                                                          |
| ------------ | --------------------------------------------------------------------------------- |
| **≤ 480px**  | Stat grids collapse to 1 column                                                   |
| **≤ 768px**  | Sidebar becomes a slide-in drawer (menu button toggles, auto-closes on nav click) |
| **≤ 1200px** | Stat grids drop to 2 columns; main chart row stacks                               |
| **≥ 1440px** | Full 4-up stats with side-by-side chart + donut on Breakdown                      |

On desktop the menu button toggles the sidebar between expanded (216px) and
icon-only (64px). On mobile/tablet there's no collapsed state — only the drawer.

## Charts

Charts use [Recharts](https://recharts.org) — `<AreaChart>`, `<BarChart>`,
and a `<PieChart>` based donut. They're wrapped in
[`components/charts.tsx`](./components/charts.tsx) with custom gradient
definitions, tooltip styling, and a donut center-label that swaps on hover —
all tuned to match the prototype's look.
