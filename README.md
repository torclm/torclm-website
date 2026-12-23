# torclm-website

The website of [TorcLM](https://github.com/torclm/torclm), an open-source LLM inference engine in Rust and CUDA for the NVIDIA DGX Spark: Tokens On Rust and CUDA, for language models. Live at [torclm.dev](https://torclm.dev).

## Working on it

```sh
npm ci
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
```

Built with [Astro](https://astro.build), fonts self-hosted through Fontsource (Space Grotesk, JetBrains Mono, both under the SIL Open Font License). A pull request builds the site; a merge to `main` deploys it to GitHub Pages (`.github/workflows/deploy.yml`). The custom domain (torclm.dev) is set in the repository's Pages settings.

- Every fact on the page lives in `src/lib/content.ts`; the speed page's figures live in `src/lib/speed.ts`, each with its source, and the build fails if one has none, taken from the engine's README, CHANGELOG and docs (serving, Qwen3, roadmap).
- The drawings are computed at build time from the logo's isometric geometry (`src/lib/iso.ts`); their colours come from the theme, so one drawing serves the dark and light themes.
- Dark by default; the switch in the navigation offers light and remembers the choice.
- Motion with [GSAP](https://gsap.com) (`src/scripts/motion.ts`), off under reduced motion; the HTML is always the final state.
- Analytics: [Umami](https://umami.is) (no cookies).

`PRODUCT.md` is the site brief and `DESIGN.md` the design rules. `AGENTS.md` holds the rules for contributors and agents: this repository is public, with no private information or decisions.
