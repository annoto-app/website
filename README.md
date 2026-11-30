# annoto.app

The website of [Annoto](https://github.com/annoto-app/annoto): the landing page and the docs.

The docs are not written here. They are the `docs/` folder of the app repo, copied in at build
time, so GitHub and the site always show the same pages. To change a docs page, edit it in the
app repo.

## Run it

```sh
npm install
npm run dev        # http://localhost:5173, docs from ../annoto
npm run build      # static site in .vitepress/dist
npm run preview
npm test           # the docs link rewriting
```

Where the docs come from:

| Variable | Default | Meaning |
| -------- | ------- | ------- |
| `ANNOTO_REPO` | `../annoto` | Path to an annoto checkout |
| `ANNOTO_REF` | (unset) | Read `docs/` from this git ref instead of the working tree, e.g. `ANNOTO_REF=main` |

On the way in, `scripts/sync-docs.mjs` turns each `README.md` into the folder's `index.md` and
points links that leave `docs/` (`../CONTRIBUTING.md`) at the file on GitHub. The docs sidebar is
built from the sections and links of `docs/README.md`.

## How it is built

- [VitePress](https://vitepress.dev) with its default theme for the docs.
- `.vitepress/theme/Landing.vue` is the landing page, `landing.css` its styles and
  `landing-demo.js` the two interactive demos (the Home and the launcher). The landing has no
  animations, on purpose.
- `.vitepress/theme/tokens/` are Annoto's design tokens (colors, type, spacing, elevation), with
  dark mode on VitePress's `.dark` class. `site.css` sets the backgrounds: Paper in light, Ink in
  dark.
- The fonts (Apfel Grotezk, Hanken Grotesk, JetBrains Mono) are served from the site itself.

## Publish

`.github/workflows/deploy.yml` builds on every push to `main`, once a day (to pick up docs changes
in the app repo), on demand, and on a `docs-updated` event, then publishes to GitHub Pages. When
the app repo has no `docs/README.md`, the run ends with a warning and publishes nothing.

Already set up: Pages builds from GitHub Actions and the custom domain is `annoto.app`.

Left to do at the DNS provider, for the apex `annoto.app`:

- `A` records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- `AAAA` records: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
- `www` as a `CNAME` to `annoto-app.github.io`

Then, in Settings › Pages, turn on **Enforce HTTPS** once GitHub has issued the certificate.

## Known advisories

`npm audit` lists advisories for Vite and esbuild. They affect the development server only
(`npm run dev`, bound to localhost), not the published static site. VitePress 1.x is tied to
Vite 5; they go away with VitePress 2.

## License

[MIT](LICENSE)
