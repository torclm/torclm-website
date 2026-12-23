# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro, static output, hosted on GitHub Pages in the `torclm` organization at torclm.dev, deployed by GitHub Actions.

## Users

- DGX Spark owners (and owners of other GB10 machines) who want local models for themselves and their coding agents. They want to know what TorcLM serves, whether their model fits, how fast it runs, and how to start.
- Engineers curious about LLM inference, Rust and CUDA, who come from GitHub, social links or an article. They want to understand how the engine works and where it is going.
- Later: Rust and CUDA contributors.

## Product Purpose

TorcLM (Tokens On Rust and CUDA, for language models) is an open-source LLM inference engine written in Rust, GPU kernels included, for one machine: the NVIDIA DGX Spark and other GB10 boxes. It serves local models to one person and a few coding agents, through the APIs agents speak.

The website's purpose: make the engine understandable at a glance and make a DGX Spark owner want to run it.

## Positioning

- Lead with the use: local coding agents (OpenCode, or any client of the OpenAI API) served from the Spark on your desk.
- Show how fast it runs: the speed page sets each release's published figures side by side per weight format, and vLLM's on the same checkpoints, each figure with its source, saying plainly where TorcLM is behind.
- Show how to run it: the container image first, then the archive; the docs page lists every `torclm serve` option, with examples, and points to the engine's `docs/serving.md` as the reference.
- One machine, done deeply: every GPU kernel written in Rust for `sm_121a`, the whole model in unified memory, no offloading, measured against the Spark's memory bandwidth.
- How it is built: AI agents write the code under one engineer's review, and a person can read how any part works.
- Lead with what ships and how it works; the future in the future tense.

## Sources

- Every fact on the site comes from the engine repository, `github.com/torclm/torclm` (Apache-2.0): its README, CHANGELOG, release notes and `docs/` (roadmap, design, serving, checks). The page keeps them in `src/lib/content.ts`.
- Speed figures are quoted with their conditions, never rounded up, and never compared with other engines: another engine's figures appear, if at all, as information.
- The site does not claim what the repository does not show: no testimonials, adoption figures or comparisons with other engines.
- Non-goals for 1.0, as the roadmap states them: other GPUs, Windows, CPU or SSD offloading, more than one node, serving many users, training.

## Brand

- Name: TorcLM, written with capital T and LM. Tagline: "Tokens On Rust and CUDA, for language models".
- Logo: the carved cube (a 2×2×2 block, the top-right voxel carved out and lifted) and the tile grid (a 3×3 grid, one tile lifted). The site uses graphite + molten.
- Voice: plain, precise, didactic; reading pleasure first, evidence as support. Never tacky. The site names no affiliation.
- The book may be named by its working title, *TorcLM: Building an LLM Inference Engine in Rust for the DGX Spark*, without a date. Articles are linked once they exist.

## Product Principles

1. Truth over hype: every claim traceable to the engine repository.
2. Sell what ships, in its own words: what it does, how to run it, what fits, how fast.
3. Readable by a person: explain, do not impress with jargon; the same "designed for humans" bar as the engine.
4. Premium open source: quiet, precise, fast, accessible; no slop.

## Accessibility & Inclusion

WCAG 2.2 AA: contrast, keyboard navigation, reduced motion respected, text alternatives for every drawing.
