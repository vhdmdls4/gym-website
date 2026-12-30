# Strong Fitness

Landing page for a fictional gym, built with React and TypeScript.

**Live site:** https://vhdmdls4.github.io/gym-website/

![Strong Fitness landing page](public/og-image.jpg)

## Features

- **Class schedule** that opens on the current day and filters by program.
- **Plate calculator**: choose a total weight and see which plates go on each side of the bar.
- **Plans** with monthly or yearly billing and a full comparison table. The chosen plan is preselected in the form.
- **Join form** with validation, loading, success and error states. There is no back end: nothing is sent or saved.
- Responsive from small phones to wide screens, keyboard accessible, and respects reduced motion.

## Stack

React 19, TypeScript, Vite, Tailwind CSS 4, Radix UI primitives, React Hook Form, Zod, Vitest and Testing Library.

## Getting started

Requires Node.js 22.22.2 or later and pnpm.

```bash
pnpm install
pnpm dev
```

| Command              | What it does                              |
| -------------------- | ----------------------------------------- |
| `pnpm dev`           | Development server                        |
| `pnpm build`         | Type check and production build in `dist` |
| `pnpm preview`       | Serve the production build                |
| `pnpm test`          | Tests in watch mode                       |
| `pnpm test:coverage` | Tests once, with coverage                 |
| `pnpm lint`          | ESLint                                    |
| `pnpm typecheck`     | TypeScript                                |
| `pnpm format`        | Prettier                                  |

## Structure

```
src/
  components/   Shared UI (button, field, segmented control, plate)
  domains/      One folder per page section, with its data, logic and tests
  layout/       Header, mobile menu and footer
  lib/          Utilities
```

Two decisions worth knowing:

- **No router.** It is a single page with anchor links, which also avoids broken deep links on GitHub Pages.
- **One place to add a back end.** `src/domains/JoinUs/submitMembership.ts` simulates the request; replacing its body connects a real service.

## Deploy

Every push to `main` is formatted, linted, type checked, tested and built. GitHub Pages is updated only if all of it passes.

## License

MIT
