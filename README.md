# Next.js + shadcn/ui template

[![build](https://github.com/vishkx/nextjs-shadcn-template/actions/workflows/build.yml/badge.svg)](https://github.com/vishkx/nextjs-shadcn-template/actions/workflows/build.yml)
[![npm](https://img.shields.io/npm/v/create-nextjs-shadcn-template)](https://www.npmjs.com/package/create-nextjs-shadcn-template)
[![License: MIT](https://img.shields.io/github/license/vishkx/nextjs-shadcn-template)](LICENSE)

A Next.js starter with components, light and dark themes, data loading and tests already wired together. See the [live demo](https://nextjs16-shadcn-template.vercel.app).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/start-page-dark.png" />
  <img src=".github/assets/start-page-light.png" alt="The start page: a live request through the stack, with the logo and version of each tool below it" />
</picture>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/lighthouse-dark.png" />
    <img src=".github/assets/lighthouse-light.png" width="480" alt="Lighthouse scores: performance 100, accessibility 100, best practices 100 and SEO 100" />
  </picture>
  <br />
  Lighthouse scores for the start page, the same on desktop and mobile. Measured locally in December 2026.
</p>

## What's included

| Tool                                                                                           | Used for                                       |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| [Next.js 16](https://nextjs.org) with [React Compiler](https://react.dev/learn/react-compiler) | Pages, API routes and production build         |
| [React 19](https://react.dev) and [TypeScript](https://www.typescriptlang.org)                 | User interface and type checks                 |
| [Tailwind CSS 4](https://tailwindcss.com) and [shadcn/ui](https://ui.shadcn.com)               | Styling, components, and light and dark themes |
| [TanStack Query](https://tanstack.com/query)                                                   | Requests and caching in the browser            |
| [Lucide](https://lucide.dev) and [Sonner](https://sonner.emilkowal.ski)                        | Icons and toast messages                       |
| ESLint and Prettier                                                                            | Code checks and formatting                     |

## Get started

You need [Bun](https://bun.com/docs/installation) 1.4 or newer and [Node.js](https://nodejs.org) 22 or newer. Bun installs the packages and runs the tests. Next.js itself runs on Node.js.

```bash
bun create nextjs-shadcn-template my-app
cd my-app
bun install
bun run dev
```

Open http://localhost:3000 and edit `src/app/page.tsx`.

If you use npm, run `npm create nextjs-shadcn-template my-app` instead of the first command.

## Scripts

| Command             | What it does                      |
| ------------------- | --------------------------------- |
| `bun run dev`       | Starts the dev server             |
| `bun run build`     | Checks the types and builds       |
| `bun run start`     | Serves the built app              |
| `bun run test`      | Runs the page tests               |
| `bun run lint`      | Checks the code with ESLint       |
| `bun run typecheck` | Checks the types without building |
| `bun run format`    | Formats the code with Prettier    |

## Project structure

```text
public/stack/      Logos on the start page
test/              Page tests
src/
  app/             One folder per page
    api/           API routes
    globals.css    Tailwind and theme colors
    layout.tsx     Shared layout, font and page title
    page.tsx       Start page
  components/      Providers, theme button and start page parts
    ui/            shadcn/ui components, yours to edit
  lib/utils.ts     cn() helper for class names
AGENTS.md          Points coding agents to the docs of your Next.js version
```

`@/` points to `src/`, so you can write `import { Button } from "@/components/ui/button"`.

## Common tasks

**Add shadcn/ui components.** The template has only the ones it uses. Add one by name, or use `--all` for the whole set:

```bash
bunx shadcn@latest add dialog
```

**Add an API route.** Create `src/app/api/<name>/route.ts`. The start page uses the one in `src/app/api/products`.

**Change the theme.** Pick one at [ui.shadcn.com/themes](https://ui.shadcn.com/themes) and paste its variables into `src/app/globals.css`. Light and dark switching uses [next-themes](https://github.com/pacocoursey/next-themes).

**Put it online.** Push your project to GitHub and import it at [vercel.com/new](https://vercel.com/new). For other hosts, see the [Next.js deployment guide](https://nextjs.org/docs/app/getting-started/deploying).

## Credits

Logos on the start page come from [Devicon](https://devicon.dev) and [Simple Icons](https://simpleicons.org), and belong to their owners.

## License

[MIT](LICENSE)
