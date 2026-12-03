---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# Landing page (torclm.dev)

Mode: Persuade. Audience: people following the build, engineers curious about LLM inference, Rust and CUDA, many with a DGX Spark. One action: follow the build on GitHub. Sections: what it is, the Spark's speed limit, what it will be, the nine milestones, how it is built, footer. The book is named, no section of its own. Never lead with conformance; no hype, no AI-landing tells (glow, gradients, rounded cards, icon triads, logo walls).

## Direction contract

THESIS: TorcLM is drawn, not advertised: the page is a drafting sheet on which the engine is laid out part by part, with its real status in the title block. It refuses the category's speed claim with two buttons, the fast/easy/efficient triad and the glowing dark hero.

OWN-WORLD: A drafting sheet with a faint 24 px grid, hairline rules and a title block. Dark theme: graphite #121212 ground, pale steel #AEB8C2 line work, text #E8EBEE. Light theme: drafting paper #F4F4F1, ink #1B1E22 line work. One accent in both: molten #F59E0B, only for the lifted tile, the primary button and the current milestone. Space Grotesk for headings and text, JetBrains Mono for labels, callouts and data. Square corners, no shadows, no gradients.

STORY: The visitor reads that TorcLM is an LLM inference engine written for the DGX Spark, sees it drawn, learns why the Spark needs its own engine (memory bandwidth sets the pace), what it will serve (the agents on their desk), where the build stands (M2 of nine), and how it is built (AI agents, one engineer's review, a book). They follow the build on GitHub.

FIRST VIEWPORT: Navigation bar with the logo, four section links, a theme switch and GitHub. Left, the headline "An inference engine for the DGX Spark, drawn in public." at about 72 px, one paragraph, the molten "Follow the build on GitHub" button with a "Read the roadmap" link, then the title block. Right, the isometric drawing: a 3x3 tile grid on a base plate, one tile lifted in molten over its dashed socket, a dimension line and three callouts. Signature interaction: the lifted tile settles toward its socket on scroll (reduced motion: still). Motion grammar: one authored settle, nothing else moves.

FORM: The engineering drawing set, position 1 on the round-1 grounded list (Impeccable's pick, chosen by the owner after three rounds), refined by the owner: the tile grid as the drawing, dark and light themes (V1 and V3), D5's clarity without its glow, N2's milestone timeline. seed: seed:0e8028bf77fc96e4

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
