# Reown Documentation

Reown's documentation site, built with [Fumadocs](https://fumadocs.dev) on Next.js. It was migrated from Mintlify, and every URL from the Mintlify site still works.

## Development

You need Node.js 22 and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # static export to out/: generates every page and fails on any broken MDX
pnpm preview    # build, then serve out/ through the Cloudflare Worker at http://localhost:8787
pnpm lint
pnpm spell
```

`pnpm dev` doesn't run the Worker, so redirects and `.md` URLs only work in `pnpm preview`.

## Contributing

1. Fork the repository and create a branch: `git checkout -b feature/your-feature-name`.
2. Make your changes, then run `pnpm build` to check that every page still builds.
3. Open a pull request and fill out the template. Every PR gets a preview URL in a comment.

See [`AGENTS.md`](./AGENTS.md) for the conventions: frontmatter, the MDX components, navigation, redirects and writing style. [`docs-writing-skill.mdx`](./docs-writing-skill.mdx) and [`reown-tone-of-voice-extract.md`](./reown-tone-of-voice-extract.md) cover voice and page structure.

## Project layout

| Path | What it is |
| --- | --- |
| `content/docs/**/*.mdx` | Pages. The file path is the URL (`content/docs/appkit/overview.mdx` → `/appkit/overview`; an `index.mdx` maps to its folder). |
| `content/navigation.json` | The sidebar: dropdowns (AppKit - Overview, React, Next, …), groups and anchors. It uses the same schema as Mintlify's `docs.json` → `navigation`. |
| `content/snippets/` | Reusable MDX partials (formerly `/snippets`). |
| `redirects.json` | Redirects, applied by the Cloudflare Worker (`worker/index.ts`). |
| `public/images/` | Images and videos, referenced as `/images/...`. |
| `components/mdx.tsx` | Every component available in MDX without an import. |
| `lib/navigation.tsx` | Turns `navigation.json` into the Fumadocs page tree. |

### Navigation (`content/navigation.json`)

| Mintlify concept | Rendered as |
| --- | --- |
| `dropdowns[]` (AppKit - Overview, React, Next, …) | The switcher at the top of the sidebar |
| Top-level `group` | A section heading in the sidebar |
| Nested `group` | A collapsible folder |
| `global.anchors[]` | Links pinned above the sidebar (Report an Issue, Blog) |
| A page not listed anywhere | Still gets a URL; its sidebar shows only the anchors |

## Hosting

The site is a static export (`output: 'export'`) served by Cloudflare Workers Static Assets, configured in `wrangler.jsonc`. There is no Next.js server.

- `out/`: every page, `/api/search.json`, `/llms*.txt`, the `.md` files, and OG images, all built by `pnpm build`.
- `worker/index.ts`: runs in front of page URLs and handles the redirects from `redirects.json`, `/<page>.md`, and Markdown for clients sending `Accept: text/markdown`. Anything else is served straight from `out/`; unknown URLs get `out/404.html`.
- Deploys: the `Deploy` GitHub Actions workflow (`.github/workflows/deploy.yml`) runs `wrangler deploy` on every push to `main`, and uploads a preview for every PR. It needs the `CLOUDFLARE_API_TOKEN` secret and the `CLOUDFLARE_ACCOUNT_ID` variable.

## Built-in extras

- `⌘K` search: the index is exported to `/api/search.json` at build time and searched in the browser.
- The `.md` version of every page (`/appkit/overview.md`), plus `/llms.txt` and `/llms-full.txt`.
- A "Copy page" button on every page.
- OG images under `/og/...`.
- PostHog and Google Tag Manager, on the same project and container as the Mintlify site.

## Building a project with AI?

If you're using Cursor (or another AI-based IDE) to build a project with Reown AppKit, the [`reown-appkit.mdc`](./reown-appkit.mdc) file in this repository contains Cursor rules and type hints for AppKit. Copy it into your project's `.cursor/rules` folder. For more info, see [Cursor's documentation](https://docs.cursor.com/context/rules#project-rules).

## Need help?

Reach out to the team on [Discord](https://discord.gg/reown).
