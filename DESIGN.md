---
name: TorcLM
description: An LLM inference engine for the DGX Spark, explained on a drafting sheet.
colors:
  molten: "#f59e0b"
  molten-hover-dark: "#fbb33c"
  molten-hover-light: "#e08e04"
  molten-face-top: "#f7b13c"
  molten-face-shade: "#a86c07"
  molten-line-light: "#a86c07"
  graphite-ground: "#121212"
  steel-line: "#aeb8c2"
  steel-rule: "rgba(174, 184, 194, 0.28)"
  steel-grid: "rgba(174, 184, 194, 0.05)"
  frost-text: "#e8ebee"
  frost-text-secondary: "#c3cad1"
  steel-dim: "#8e98a2"
  chalk-wordmark: "#f2f2ef"
  drafting-paper: "#f4f4f1"
  ink-line: "#1b1e22"
  ink-rule: "rgba(27, 30, 34, 0.22)"
  ink-grid: "rgba(27, 30, 34, 0.055)"
  ink-text: "#15171a"
  ink-text-secondary: "#3c424a"
  ink-dim: "#5a616a"
  pencil-lm: "#4a4f57"
typography:
  display:
    fontFamily: "Space Grotesk Variable, system-ui, sans-serif"
    fontSize: "clamp(44px, 5.2vw, 74px)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  display-section:
    fontFamily: "Space Grotesk Variable, system-ui, sans-serif"
    fontSize: "clamp(42px, 5vw, 72px)"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Space Grotesk Variable, system-ui, sans-serif"
    fontSize: "clamp(34px, 3.6vw, 52px)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Space Grotesk Variable, system-ui, sans-serif"
    fontSize: "30px"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  figure:
    fontFamily: "Space Grotesk Variable, system-ui, sans-serif"
    fontSize: "44px"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "-0.03em"
    fontFeature: "tnum"
  lede:
    fontFamily: "Space Grotesk Variable, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Space Grotesk Variable, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "JetBrains Mono Variable, ui-monospace, monospace"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1
  callout:
    fontFamily: "JetBrains Mono Variable, ui-monospace, monospace"
    fontSize: "12.5px"
    fontWeight: 500
    lineHeight: 1.35
  field-label:
    fontFamily: "JetBrains Mono Variable, ui-monospace, monospace"
    fontSize: "10.5px"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.06em"
rounded:
  none: "0px"
spacing:
  grid: "24px"
  gutter: "64px"
  gutter-tablet: "28px"
  gutter-mobile: "16px"
  band: "100px"
  band-tablet: "72px"
  band-mobile: "56px"
  stack: "40px"
  row: "48px"
components:
  button-primary:
    backgroundColor: "{colors.molten}"
    textColor: "{colors.graphite-ground}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "54px"
  button-primary-hover:
    backgroundColor: "{colors.molten-hover-dark}"
  button-primary-light:
    backgroundColor: "{colors.molten}"
    textColor: "{colors.ink-text}"
  button-primary-hover-light:
    backgroundColor: "{colors.molten-hover-light}"
  text-link:
    textColor: "{colors.frost-text}"
    typography: "{typography.label}"
  theme-switch:
    backgroundColor: "transparent"
    textColor: "{colors.frost-text}"
    rounded: "{rounded.none}"
    size: "44px"
  title-block-cell:
    textColor: "{colors.frost-text}"
    rounded: "{rounded.none}"
    padding: "8px 12px"
  milestone-cell:
    textColor: "{colors.frost-text}"
    rounded: "{rounded.none}"
    padding: "18px 16px 22px"
  milestone-cell-current:
    backgroundColor: "{colors.molten}"
    textColor: "{colors.graphite-ground}"
---

# Design System: TorcLM

## Overview

**Creative North Star: "The Drafting Sheet"**

TorcLM is drawn, not advertised. Every surface is a sheet from an engineering drawing set: a faint square grid underneath, hairline rules dividing the page into bands, a title block that states the project's real status, and an isometric drawing of the engine's parts with dimension lines and numbered callouts. The page explains the engine the way a drawing explains a machine: part by part, labelled, with true values on the dimensions.

The system exists in two themes that are one design. Dark is graphite ground with pale steel line work; light is drafting paper with ink line work. Dark leads: every first visit opens on graphite, whatever the system setting, to match the brand's other assets (the README banner, the social cards). A 44 px switch in the navigation offers light, and the choice is stored in `localStorage` under `torclm-theme`. Every color is a CSS custom property set per theme, so the same markup and the same SVG drawing serve both.

The density is calm and spacious: wide bands (100 px vertical padding), large tight-set Space Grotesk headings, and short monospace labels that carry data. Depth comes from the isometric projection and the hatching, never from shadows. One warm color, molten, marks the part in motion and the thing to do now; everything else is neutral.

**Key Characteristics:**
- A faint 24 px drafting grid on every band; hairline rules between bands.
- Isometric 2:1 drawings built from one geometry (`src/lib/iso.ts`) shared with the logo.
- One accent, molten, kept to the lifted part, the primary action and the current state.
- Square corners everywhere; circles appear only as drawing balloons.
- Flat: no shadows, no color gradients, no glow.
- Space Grotesk (the wordmark's face) for words, JetBrains Mono for labels, callouts and data.
- Motion in three authored places, with GSAP: the hero drawing, the speed scale and the milestone strip. Under reduced motion nothing moves.

## Colors

A neutral drafting palette in two themes (cool graphite and steel by night, warm paper and ink by day) with a single molten accent shared by both.

### Primary
- **Molten line on paper** (`molten-line-light`): on the light theme, molten line work and small markers (the lifted tile's outline and hatching, its dashed socket and lift line, the speed scale's arrow and "today" marker) use the logo's molten shade #a86c07, 3.96:1 on paper, so they meet the 3:1 contrast graphics need. Molten stays the fill. On dark they use molten itself.
- **Molten** (`molten`): the one accent, identical in both themes. It fills the primary button and the release marker above the headline, strokes and hatches the lifted tile in the hero drawing (with its dashed socket and lift line), fills the released milestone's cell, and marks "today" on the speed scale with its dashed lowering arrow. In the dark theme it also colors the wordmark's "LM", the focus ring, the text selection and the caret.
- **Molten hover** (`molten-hover-dark`, `molten-hover-light`): the primary button's hover. It lightens on graphite and deepens on paper.
- **Molten faces** (`molten-face-top`, `molten`, `molten-face-shade`): the lifted voxel of the carved-cube mark, top, right and left faces. These belong to the logo and stay the same in both themes.

### Neutral (dark theme)
- **Graphite Ground** (`graphite-ground`): the page background and the text on molten.
- **Pale Steel Line** (`steel-line`): drawing line work, dimension lines, leaders, axes and the hover border of the theme switch.
- **Steel Rule** (`steel-rule`): hairline rules between bands, in the title block, around milestone cells.
- **Steel Grid** (`steel-grid`): the 24 px drafting grid, barely there.
- **Frost Text** (`frost-text`) and **Frost Secondary** (`frost-text-secondary`): headings and body; secondary prose (lede, muted paragraphs).
- **Steel Dim** (`steel-dim`): title-block field labels, planned milestones, scale numbers.
- **Chalk** (`chalk-wordmark`): the "Torc" of the wordmark.
- Mark faces (logo, not reused elsewhere): top `#d1d7dc`, right `#aeb8c2`, left `#7f8f9f`, outline `#4a5058`.

### Neutral (light theme)
- **Drafting Paper** (`drafting-paper`): the page background.
- **Ink Line** (`ink-line`), **Ink Rule** (`ink-rule`), **Ink Grid** (`ink-grid`): the same three roles as steel line, rule and grid.
- **Ink Text** (`ink-text`), **Ink Secondary** (`ink-text-secondary`), **Ink Dim** (`ink-dim`): text roles. Ink text is also the light theme's focus ring and the text on molten.
- **Pencil** (`pencil-lm`): the wordmark's "LM" on paper.
- Mark faces: top `#666d78`, right `#4a4f57`, left `#24272b`, outline `#2e3238`.

### Named Rules
**The One Molten Rule.** Molten marks only the part in motion (the lifted tile, the next token), the one action (the primary button, one per view) and the current state (the release marker, the released milestone, the VERSION cell, "today" on a scale). A molten decoration is a breach, and so is a molten hover highlight: highlights use the line color.

**The Molten Fills On Paper Rule.** On the light theme molten is never text: the current-state value turns ink and gains a 9 px molten square; the wordmark's "LM" turns pencil; focus turns ink. Molten text is allowed only on graphite.

**The Syntax Colors Rule.** Commands get two quiet hues of their own, steel blue for flags (`syntax-flag`: #8fb8d4 on graphite, #2b5f7e on paper) and sage for strings (`syntax-string`: #a9c79a, #3f6b2f), on a panel one step off the ground (`panel`: #1a1c1f, #eaeae6). They appear only inside command blocks and the options table, never as decoration, and molten never colors code.

**The Two Themes, One Drawing Rule.** No color is written into markup or SVG. Every fill and stroke reads a theme variable, so one drawing serves both themes.

## Typography

**Display Font:** Space Grotesk Variable (with system-ui, sans-serif)
**Body Font:** Space Grotesk Variable
**Label/Mono Font:** JetBrains Mono Variable (with ui-monospace, monospace)

Both faces are self-hosted through Fontsource (`@fontsource-variable/space-grotesk`, `@fontsource-variable/jetbrains-mono`).

**Character:** Space Grotesk is brand-pinned: it is the TorcLM wordmark's face, so headings and the name speak with one voice. Set tight and heavy at display sizes, it reads like lettering on a drawing; JetBrains Mono carries everything that would be lettered by a drafter's stencil: labels, callouts, dimensions, data.

### Hierarchy
- **Display** (600, `clamp(44px, 5.2vw, 74px)`, 0.98, -0.035em): the hero headline only, balanced, max 11.5em.
- **Display Section** (600, `clamp(42px, 5vw, 72px)`, 0.95, -0.04em): the one or two section headlines that carry the page's turns (the roadmap, the closing).
- **Headline** (600, `clamp(34px, 3.6vw, 52px)`, 1, -0.03em): ordinary section headlines.
- **Title** (600, 25 to 30 px, 1.1 to 1.15, -0.02em): row and item titles in lists of statements.
- **Figure** (700, 44 px, 0.9, tabular figures): milestone identifiers (M0 to M8) and the speed figures; the only 700 weight.
- **Lede** (400, 20 px, 1.5): the one paragraph under the hero headline, max 31em, secondary text color.
- **Body** (400, 17 px, 1.55; long-form 18 px, 1.6): prose, in secondary text color when it supports a heading.
- **Label** (mono 500, 14 px, 1): navigation and footer links, text links beside the primary button.
- **Callout** (mono 500, 12.5 px, 1.35): drawing callouts and annotations; 12 to 14 px for SVG data labels.
- **Field Label** (mono 500, 10.5 px, 0.06em, uppercase as written): title-block field names only.

### Named Rules
**The Stencil Rule.** Mono is for what a drafter would letter: labels, callouts, dimensions, field names, data. Sentences and headings are Space Grotesk.

**The Uppercase Belongs To The Title Block Rule.** Uppercase appears only as title-block field names, a drawing convention. It is not a heading device.

## Layout

The page is a vertical stack of full-width bands. Each band is a sheet (the 24 px grid as background) separated from the next by a 1 px rule; inside, content stacks with a 40 px gap. Horizontal gutters are 64 px on desktop, 28 px under 1100 px, 16 px under 640 px; band padding is 100, 72 and 56 px at the same steps.

The hero fills up to the viewport (`min(100svh, 940px)`): copy on the left, the drawing in a column up to 700 px on the right. Under 1100 px it becomes one column and the drawing caps at 640 px. Split bands (a heading and its text beside a list of steps, a spec sheet or a figure; a heading beside its note; a title beside its text) use a fixed left column (440 to 460 px) and a fluid right one, and collapse to one column under 1100 px. Figures run three columns, then one. The milestone strip runs nine equal columns, then three, then a single list where each row reads mark, identifier, name and state.

Under 640 px the hero drawing crops to its plate and tiles, and its callouts give way to numbered balloons and a numbered list below it; the speed scale swaps for a compact, still version; the models table stacks its rows.

Breakpoints: 1100 px and 640 px.

## Elevation & Depth

The system is flat. There is no `box-shadow` anywhere. Depth exists only inside drawings, conveyed by the isometric 2:1 projection (`X = x - y`, `Y = (x + y) / 2 - z`), by three face tones on the logo, and by diagonal hatching on top faces (fine line hatching at 22% opacity for resting parts, a denser molten hatching for the lifted part). Surfaces are separated by hairline rules and a heavier 2 px text-colored rule at the head of a list, never by layering.

### Named Rules
**The Drawn Depth Rule.** If something needs to look raised, draw it in isometric with the shared geometry; never lift a box with a shadow.

**The Grid Is Not A Gradient Rule.** The 24 px drafting grid is drawn with hard-stop 1 px `linear-gradient` lines; that is the only use of `linear-gradient`. Color transitions, glows and fades on surfaces are not part of the world.

### Motion
Motion explains; it never decorates. It runs with GSAP (`src/scripts/motion.ts`) in three places, and only under `prefers-reduced-motion: no-preference`. The HTML is always the final state: each animation sets its own starting state, so without script or under reduced motion every drawing stays as drawn.

- **The hero drawing.** On load the plate, tiles, dimension and leaders draw themselves in (under 2 s), then a loop shows decoding: a read sweeps the tiles back to front (every token reads every weight), the token lifts away, a counter ticks, and the next token rises out of its socket. A caption says it is slowed down. The loop pauses off screen. Hovering a callout lights the part it names (the token, the tiles, the plate) in the line color and holds the loop; the hover also works under reduced motion, without fading. A class set in `<head>` hides the drawing until its draw-in starts, and is dropped after 2.5 s if the script never runs.
- **The speed scale.** When in view, it draws itself, then loops one token: a bar fills from 0 to the current weight format's floor while a counter reads the gigabytes of weights, a dashed stretch runs on to today, and a dashed arrow runs from the previous format's floor to today's mark. The previous format stays drawn as a dashed floor and a hollow mark.
- **The milestone strip.** Once, when in view: cells rise in, the done marks pop, the released cell fills molten, the next mark draws itself. A status does not loop.

Anchor-link smooth scrolling is the one other movement, gated the same way. Hover states elsewhere change instantly, without transitions. Reference sections (steps, spec sheet, models) do not move.

## Shapes

Every corner is square (0 px): buttons, the theme switch, title-block cells, milestone cells, rules. The recurring silhouette is the isometric tile: a rhombus on the milestone marks (22 px), a slab in the hero drawing, a voxel in the logo. Circles appear only as numbered drawing balloons (the SVG balloons and the 22 px note numbers on small screens) and the leader dots, which are drafting conventions, not rounded corners. Lines carry meaning by style: solid for parts, dashed for a socket, a lift or a planned milestone, a dotted arrow for a future change.

## Components

### Buttons
Blunt and unmistakable: one per view, molten, square.
- **Shape:** square corners (0 px), 54 px tall, 24 px side padding, 12 px gap to an optional 20 px inline SVG mark.
- **Primary:** molten fill, ground-colored text (graphite on dark, ink on light), Space Grotesk 600 at 17 px.
- **Hover / Focus:** hover swaps to the theme's molten hover; focus is a 2 px outline offset 3 px in the text color (so it stays visible against molten).
- **Text link:** the secondary action beside a button is a plain underlined mono link (15 px, underline offset 5 px) that thickens its underline on hover.

### Title Block
The signature status component: a definition list laid out as a drafting title block, four columns (two on small screens), 1 px rule cells with 8 px by 12 px padding. Field names in the field-label style and dim color; values in 14 px Space Grotesk. The current-state value (VERSION) is molten on dark, and ink with a 9 px molten square on light. Values are facts from the engine repository, never invented.

### Milestone Strip
An ordered list of cells under a 2 px text-colored head rule, separated by hairline rules. Each cell holds a tile mark, the identifier in the figure style, a name (600, 16 px) and a state line (13.5 px). States are drawn by the tile mark: filled for done, outlined for next, dashed and dim for planned. The released milestone's cell is filled molten with ground-colored text and an inverse mark.

### Steps, Spec Sheet, Models Table, Figures
Reference material, no cards, each under a 2 px text-colored head rule with hairline rules between rows.
- **Steps:** a numbered list; each row holds a 26 px balloon number, a title (600), a command block and a muted note.
- **Command block:** a square panel (`panel`, 1 px rule border) holding the command in mono 13.5 px, kept on its lines as typed (long JSON is laid out over lines so nothing scrolls on desktop; it scrolls sideways on phones), with a square Copy button top right (rule border, line-colored on hover) that copies the commands without their `$` prompts and says "Copied". Syntax colors, inside command blocks only: the prompt and continuation backslashes dim, the command name bold, flags `syntax-flag`, quoted strings `syntax-string`, `<placeholders>` italic with a dotted underline. Option names in the options table take the flag color.
- **Spec sheet:** a definition list laid out like the title block: field names in the field-label style (a 180 px column), values in body text.
- **Models table:** model, state (mono 13 px) and notes, grouped under row-group headers in the field-label style ("IN 0.6.0", "COMING NEXT"). Under 640 px each row stacks.
- **Figures:** a value in the figure style (44 px, 700, tabular) with its unit at 18 px, a muted line under it, and one mono caption for the conditions of all of them.
- **Options table:** the models table's style for `torclm serve`'s options on the docs page: option, default, what it does; code in mono. Under 640 px each row stacks.
- **Examples:** on the docs page, a two-column grid of commands under the head rule (one column under 1100 px): a 20 px title that links to itself, a muted paragraph, the command, and a muted note.
- **Speed tables:** on the speed page, a workload per row (label, unit in dim mono under it) and a column per release or engine (version in Space Grotesk 600 over its date in the field-label style), figures right-aligned in mono 15 px with tabular numbers. Each figure links to its source with a dotted underline and a small dim footnote number; a line with no published figure reads "not measured" in dim mono. Under the table, the column notes and the numbered sources in mono 12.5 px. Under 640 px each row stacks, each figure beside its column's name. No molten: no column is the current state.
- **Statement rows:** full-width rows split by hairline rules (title on the left, text on the right).

### Navigation
A single bar under a hairline rule: the mark (28 px) and wordmark on the left, mono 14 px links pushed right (the home page's sections, then the speed and docs pages) (underline on hover, 10 px vertical padding for the touch target), then a 44 px square theme switch (1 px rule border, line-colored on hover, sun or moon stroke icon) and a GitHub link (44 px tall). Under 1100 px the section links drop to their own scrollable row.

### Isometric Drawing
The hero drawing: a 3 by 3 tile grid on a base plate, one tile (the next token) lifted in molten over its dashed socket, a dimension line carrying a true value in mono, and three callouts. It is drawn in px on a 720 by 500 sheet (70 px to the isometric unit) from `src/lib/iso.ts`. Callouts are SVG text in mono 13 px: a leader at 60 degrees, a 26 px horizontal shoulder, then a two-line label; they name the part and what it does, never a slogan. Faces fill with the ground color and stroke with the line color (1.4 px on dark; 1.6 px on light, where the hatching is also denser), so the drawing reads as line work in both themes. Hatching, leaders and dimensions are 1 px.

### Speed Scale
A data figure drawn as a ruler: steel axis, ticks every 5 with majors every 20, mono numbers in the dim color, a solid floor line, a translucent bar for one token's read of the weights, a molten diamond for today, and a dashed molten arrow for a change still to come, which never ends on a value. Labels are mono 13 px. A mono caption states the unit and the conditions.

## Do's and Don'ts

### Do:
- **Do** put every band on the 24 px drafting grid and separate bands with a 1 px rule.
- **Do** keep molten to the lifted part, the one primary action and the current state; one molten button per view.
- **Do** read every color from a theme variable so the same markup and drawings work in dark and light.
- **Do** letter labels, callouts, dimensions and data in JetBrains Mono; write sentences and headings in Space Grotesk.
- **Do** draw depth with the shared isometric geometry and hatching.
- **Do** state real values on dimensions, title blocks and scales, with their unit and conditions.
- **Do** keep motion to the three authored pieces, make each one explain something, and leave everything still under reduced motion.

### Don't:
- **Don't** round corners; the only circles are drawing balloons and leader dots.
- **Don't** use box shadows, glows, or color gradients; the grid's hard-stop lines are the only `linear-gradient`.
- **Don't** set molten text on the light theme; fill a shape instead.
- **Don't** wrap content in cards; use rules, cells and bands.
- **Don't** set headings or sentences in uppercase; uppercase is for title-block field names.
- **Don't** add a second accent color, or a second molten action in the same view.
