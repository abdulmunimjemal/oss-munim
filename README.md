# oss.munim.io

Documentation hub for [Abdulmunim Jundurahman](https://github.com/abdulmunimjemal)'s
projects. [Nova](https://oss.munim.io/nova/), a voice assistant for macOS
(free for personal use, source available), comes first; then the open-source
tools. Built with [Astro](https://astro.build) +
[Starlight](https://starlight.astro.build).

Featured project: **[Nova](https://github.com/abdulmunimjemal/nova)**. Its full
docs live at <https://abdulmunimjemal.github.io/nova/>; the pages here are a short
introduction.

## Develop

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # static site, written to dist/
pnpm preview    # preview the built site
```

## Structure

```
src/
  content/docs/
    nova/                  # the featured project, first in the sidebar
    promptsize/            # one folder per project
      index.mdx
      quick-start.md
      ...
  styles/tokens.css        # design tokens shared with www.munim.io
  styles/theme.css         # Starlight themed to match www.munim.io
  components/              # header, site title, footers (Starlight overrides)
  pages/index.astro        # landing page (the OSS hub)
astro.config.mjs           # site URL + sidebar navigation
```

### Adding another project

1. Create `src/content/docs/<project>/` and add Markdown/MDX pages.
2. Add a sidebar group in `astro.config.mjs`.
3. Add it to the project list on the landing page (`src/pages/index.astro`).

## Deploy (to `oss.munim.io`)

The site is static (`dist/`), so any static host works. The canonical URL is
already set to `https://oss.munim.io` in `astro.config.mjs`.

- **Vercel / Netlify / Cloudflare Pages** — connect the repo, build command
  `pnpm build`, output directory `dist`, then point the `oss` subdomain at it.
- **GitHub Pages** — build and publish `dist/`, and add a `CNAME` with
  `oss.munim.io`.

No deploy config is committed yet — wire up whichever host you prefer.
