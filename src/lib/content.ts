// Every fact on the page, in one place. Sources: the engine's README, CHANGELOG, release notes and docs/roadmap.md
// (github.com/torclm/torclm). Speed figures are the README's; keep them in step with it.
export const GITHUB = "https://github.com/torclm/torclm";
export const RELEASE = "https://github.com/torclm/torclm/releases/latest";
export const ROADMAP = "https://github.com/torclm/torclm/blob/main/docs/roadmap.md";
export const DESIGN = "https://github.com/torclm/torclm/blob/main/docs/design.md";
export const VERSION = "0.1.0";
export const TAGLINE = "Tokens On Rust and CUDA, for language models";
export const BOOK = "TorcLM: Building an LLM Inference Engine in Rust for the DGX Spark";
export const WHAT =
  "TorcLM is an open-source inference engine in Rust and CUDA, written for the NVIDIA DGX Spark. Version 0.1 serves Qwen3 through the OpenAI API, with batching and a prefix cache, so a coding agent like OpenCode works against it from start to finish.";

export const STEPS = [
  { title: "Download and check the archive", cmd: `torclm-${VERSION}-aarch64-linux-sm_121a.tar.gz\n$ sha256sum -c SHA256SUMS`, note: "" },
  { title: "Check the machine", cmd: "$ torclm check", note: "The GPU, the driver and the memory, before anything loads." },
  { title: "Serve a model", cmd: "$ torclm serve --model Qwen/Qwen3-8B", note: "Downloads the weights into your Hugging Face cache, then listens on 127.0.0.1:8000." },
  { title: "Point your agent at it", cmd: "http://127.0.0.1:8000/v1", note: "In OpenCode, as an OpenAI-compatible provider. Or talk to it yourself: torclm chat." },
];

export const SERVES: { k: string; v: string; code?: string }[] = [
  { k: "API", v: "OpenAI Chat Completions, streamed or not. Tool calls and reasoning come back in their own fields." },
  { k: "SERVING", v: "Up to 8 requests at once, with continuous batching, chunked prefill and a paged KV cache." },
  { k: "PREFIX CACHE", v: "On by default: an agent's long prompt is read once, not at every turn." },
  { k: "CONTEXT", v: "40,960 tokens; up to 131,072 with YaRN, on request." },
  { k: "SAMPLING", v: "Temperature, top-k, top-p and a seed. With --reproducible, the same reply bit for bit.", code: "--reproducible" },
  { k: "NOT YET", v: "The Responses and Anthropic Messages APIs (M6). Grammars (M6). 4-bit weights and CUDA graphs (M4)." },
];

export const MODELS_NOW = [
  { name: "Qwen3-8B", state: "Checked against transformers", note: "The reference model: tuned and measured; about 36 GB at the server's defaults." },
  { name: "Qwen3-4B", state: "Checked against transformers", note: "Under its own, looser tolerances." },
  { name: "Qwen3 0.6B, 1.7B, 4B-Instruct-2507, 14B, 32B", state: "Runs", note: "They load, answer and call tools; not compared with a reference yet." },
];
export const MODELS_NEXT = [
  { name: "Qwen3.8-27B", state: "Planned · M5", note: "Gated DeltaNet layers and FP8 GEMMs." },
  { name: "Qwen4-35B-A3B", state: "Planned", note: "Mixture of experts." },
  { name: "Inkling 2 Mini", state: "Planned · M7", note: "Mixture of experts in NVFP4, with its drafter head." },
];

export const FIGURES = [
  { v: "14.3", unit: "tokens/s", what: "One request, short prompt." },
  { v: "101", unit: "tokens/s", what: "Eight requests at once, in total." },
  { v: "1.54", unit: "s", what: "To the first token of a 4,000-token prompt." },
];
export const FIGURES_NOTE = "DGX Spark, Qwen3-8B in BF16, the server's defaults, median of 5 runs. Decode measured on the engine itself.";

export type State = "done" | "released" | "next" | "planned";
export const MILESTONES: { id: string; name: string; state: State }[] = [
  { id: "M0", name: "Toolchain spike", state: "done" },
  { id: "M1", name: "Public repository and foundations", state: "done" },
  { id: "M2", name: "Qwen3-8B, correct", state: "done" },
  { id: "M3", name: "Serving: the first release", state: "released" },
  { id: "M4", name: "Qwen3-8B, fast", state: "next" },
  { id: "M5", name: "Qwen3.8-27B", state: "planned" },
  { id: "M6", name: "Drafters and the agent APIs", state: "planned" },
  { id: "M7", name: "Inkling 2 Mini", state: "planned" },
  { id: "M8", name: "1.0", state: "planned" },
];
export const STATE_LABEL: Record<State, string> = {
  done: "Done",
  released: `Released: ${VERSION}`,
  next: "Next",
  planned: "Planned",
};

export const BUILT = [
  { title: "AI agents write the code.", text: "One engineer directs, reviews every piece and decides at a human pace." },
  { title: "No black box.", text: "Every subsystem has a short design note, and every milestone a walkthrough a person can follow." },
];
