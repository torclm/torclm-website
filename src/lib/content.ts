// Every fact on the page, in one place. Sources: the engine's README and docs/roadmap.md (github.com/torclm/torclm).
export const GITHUB = "https://github.com/torclm/torclm";
export const ROADMAP = "https://github.com/torclm/torclm/blob/main/docs/roadmap.md";
export const DESIGN = "https://github.com/torclm/torclm/blob/main/docs/design.md";
export const TAGLINE = "Tokens On Rust and CUDA, for language models";
export const BOOK = "TorcLM: Building an LLM Inference Engine in Rust for the DGX Spark";
export const WHAT =
  "TorcLM is an open-source LLM inference engine in Rust and CUDA, written for the NVIDIA DGX Spark: kernels for its GB10 chip, the whole model in its 128 GB of unified memory, and the APIs your coding agents speak.";

export type State = "done" | "verified" | "next" | "planned";
export const MILESTONES: { id: string; name: string; state: State }[] = [
  { id: "M0", name: "Toolchain spike", state: "done" },
  { id: "M1", name: "Public repository and foundations", state: "done" },
  { id: "M2", name: "Qwen3-8B, correct", state: "verified" },
  { id: "M3", name: "Serving: first release, 0.1", state: "next" },
  { id: "M4", name: "Qwen3-8B, fast", state: "planned" },
  { id: "M5", name: "Qwen3.8-27B", state: "planned" },
  { id: "M6", name: "Drafters and the agent APIs", state: "planned" },
  { id: "M7", name: "Inkling 2 Mini", state: "planned" },
  { id: "M8", name: "1.0", state: "planned" },
];
export const STATE_LABEL: Record<State, string> = {
  done: "Done",
  verified: "Built and verified, in review",
  next: "Next",
  planned: "Planned",
};

export const WILL_BE = [
  { title: "Kernels written for sm_121a", text: "The GB10's own architecture, compiled ahead of time; no datacenter kernels bent to fit." },
  { title: "Measured against the bandwidth", text: "Every number is set against the Spark's own streaming ceiling, the limit that sets its pace." },
  { title: "The whole model in unified memory", text: "Up to the 128 GB of the box, with drafting on by default. No offloading to the CPU or disk." },
  { title: "The APIs your agents speak", text: "Planned: OpenAI Chat Completions and Responses, Anthropic Messages, tool calls, structured output." },
];

export const BUILT = [
  { title: "AI agents write the code.", text: "One engineer directs, reviews every piece, and decides at a human pace." },
  { title: "Every part is explained.", text: "A short design note for each subsystem; a walkthrough a person can follow at the end of each milestone." },
  { title: "Read, credited, never copied.", text: "Other engines are studied and credited by commit in the repository; no code is copied." },
];
