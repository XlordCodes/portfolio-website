# Portfolio

`/` opens the desktop at desktop width and falls back to the classic index on narrow screens, coarse pointers and reduced-motion settings. `/classic` and `/desktop` link straight to either view. All of them list the same six projects, with a static detail route for each entry. Project data live in `app/projects.ts`.

Run `npm ci`, then `npm run dev`. Run `npm run build` before opening a pull request.

## Static hosting

`npm run build` exports the site into `out/`. The default host origin is
`https://xlordcodes.github.io`, with the project prefix `/portfolio-website`.
For a custom domain at the root, set `SITE_ORIGIN` to its HTTPS origin and
`SITE_BASE_PATH` to an empty string at build time. For a local root-path preview,
run `SITE_BASE_PATH='' npm run build` and serve the `out/` directory with any
static file server. Point the host at `out/`, not `.next/`. The desktop is a
client-side enhancement; all project pages have standalone HTML.
