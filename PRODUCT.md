# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro, static output, hosted on GitHub Pages in the `torclm` organization and deployed by GitHub Actions. Nothing paid. A custom domain may come later.

## Users

People following the build: engineers curious about LLM inference engines, Rust and CUDA. They come from GitHub, X, Hacker News-style links or an article. They want to understand what TorcLM is, why it is being built this way, and how far along it is, then follow it: star the repository, follow on X, read the roadmap and its receipts, and later the articles and the book.

Later audiences, not served first: DGX Spark owners who will try TorcLM from release 0.1 (milestone M3), and Rust/CUDA contributors.

## Product Purpose

TorcLM (Tokens On Rust and CUDA, for language models) is an open-source LLM inference engine written in Rust, GPU kernels included, for one machine: the NVIDIA DGX Spark and other GB10 boxes. It serves local models of the 8 to 35 billion parameter class to one person and a few coding agents, through the APIs agents already speak (OpenAI Chat Completions and Responses, Anthropic Messages).

The website's purpose: make the project understandable at a glance and worth following while it is being built in public.

## Positioning

- Built step by step, in public, by AI agents under one engineer's direction, and explained by a book and an article series. The README's promise: "A Rust and CUDA inference engine for local AI on DGX Spark. Built by AIs, designed for humans." "Designed for humans" is a requirement: a person must be able to read how any part works.
- Correctness first, checked against independent references, with a comparison rule and tolerances committed before the first forward pass. Numbers come with their receipts or are not claimed.
- One machine, done deeply: the whole model in unified memory, kernels compiled ahead of time for `sm_121a`, no offloading.

## Operating Context

- Status is pre-alpha. M1 (foundations) is done; M2 (Qwen3-8B, correct) is built and verified, awaiting the maintainer's review; M3 (serving, first release 0.1) is next. Nothing serves yet and there is nothing to install: it builds from source.
- The roadmap (M0 to M8, then 1.0) has no dates: "the project moves at the pace of its review". Each milestone ends with tests, receipts and a walkthrough a person can follow.
- Models, one at a time: Qwen3-8B, Qwen3.8-27B, Inkling 2 Mini; more after 1.0.
- The engine repository is `github.com/torclm/torclm` (Apache-2.0). Its README, `docs/roadmap.md`, `docs/design.md` and `docs/checks.md` are the public sources of truth for any claim on the site.

## Capabilities and Constraints

- What works today: Qwen3-8B on one request at a time, BF16, greedy decoding, output matching Hugging Face `transformers` under the committed rule; a terminal conversation, `torclm chat`. Decode about 70 ms a token (about 14 tokens per second) on readable reference kernels; fast kernels are M4's work.
- Speed claims on the site only as stated in the engine's README or roadmap, with their caveats; never rounded up, never compared with other engines before the published benchmark milestones (M4, M6, M8).
- Non-goals for 1.0: other GPUs, Windows, CPU or SSD offloading, more than one node, serving many users, training.
- Undecided: the project's X handle, a custom domain, the website's license.

## Brand Commitments

- Name: TorcLM, written with capital T and LM. Tagline: "Tokens On Rust and CUDA, for language models".
- Logo: two shapes, both kept: the carved cube (a 2×2×2 block, the top-right voxel carved out and lifted) and the tile grid (a 3×3 grid, one tile lifted). Colour pairs kept: slate + ochre and graphite + molten; which pair leads is undecided.
- Assets already chosen: the README banner ("tile field", graphite + molten, dark), the social cards (blueprint drawing), the X header (name on the right, tile field on the left) and avatars.
- Voice: plain, precise, didactic; reading pleasure first, evidence as support. Never tacky. The site names no employer or affiliation.
- The book's working title may be named: *TorcLM: Building an LLM Inference Engine in Rust for the DGX Spark*. No date. The article series will be published on The Serving Stack; link articles only once they exist.

## Evidence on Hand

- The engine's README, roadmap and checks (public, with receipts in the merged pull requests).
- The logo masters and exports (SVG, PNG, social cards, banner).
- Absent, and not to be fabricated: users, testimonials, adoption figures, benchmarks against other engines, a release, an install command, a book release date, published articles.

## Product Principles

1. Truth over hype: every claim traceable to a receipt in the engine repository.
2. Show the build, not a product that does not exist yet: status, roadmap and how it is made are the story.
3. Readable by a person: explain, do not impress with jargon; the same "designed for humans" bar as the engine.
4. Premium open source: quiet, precise, fast, accessible; no slop.

## Accessibility & Inclusion

WCAG 2.2 AA: contrast, keyboard navigation, reduced motion respected, text alternatives for every drawing.
