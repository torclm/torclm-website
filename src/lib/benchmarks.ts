// The benchmarks page (/benchmarks/): every figure, with its source. Nothing here is measured for the site: each number is copied
// from a document published with a release (the engine's CHANGELOG, README or docs/bench.md at that release's tag) or
// from a published article, and `src` names it. A line with no published figure is `null` and reads "not measured".
// `checkBenchSources()` runs at build time and fails the build if a figure has no source.

const ENGINE = "https://github.com/torclm/torclm/blob";
// The engine's docs after 0.6.0: the 4K lines of 0.6.0's receipts and vLLM on NVFP4, published after the tag.
const DOCS_AFTER_060 = "4361832f2d6a1e90b00c6a51b87d49596fed2b1f";

export interface Source {
  /** What the reader sees in the source list. */
  label: string;
  url: string;
  /** The release tag the document is read at, or the article's publication date. */
  at: string;
}

export const SOURCES = {
  c010: { label: "CHANGELOG.md at v0.1.0, “Checked” (the release checks, two passes)", url: `${ENGINE}/v0.1.0/CHANGELOG.md#checked`, at: "v0.1.0" },
  r020: { label: "README.md at v0.2.0, “Status” (8 December 2026)", url: `${ENGINE}/v0.2.0/README.md#status`, at: "v0.2.0" },
  b030: { label: "docs/bench.md at v0.3.0, “FP8 weights: receipts of 0.3.0's code” (11 December 2026)", url: `${ENGINE}/v0.3.0/docs/bench.md#fp8-weights-receipts-of-030s-code`, at: "v0.3.0" },
  b040: { label: "docs/bench.md at v0.4.0, “FP8 KV cache and FP8 activations: receipts of 0.4.0's code” (17 December 2026)", url: `${ENGINE}/v0.4.0/docs/bench.md#fp8-kv-cache-and-fp8-activations-receipts-of-040s-code`, at: "v0.4.0" },
  b050: { label: "docs/bench.md at v0.5.0, “Graphs and PDL: receipts of 0.5.0's code” (20 December 2026)", url: `${ENGINE}/v0.5.0/docs/bench.md#graphs-and-pdl-receipts-of-050s-code`, at: "v0.5.0" },
  b060: { label: "docs/bench.md at v0.6.0, “NVFP4 weights: receipts of 0.6.0's code” (23 December 2026)", url: `${ENGINE}/v0.6.0/docs/bench.md#nvfp4-weights-receipts-of-060s-code`, at: "v0.6.0" },
  r060: { label: "README.md at v0.6.0, “Speed” (22 and 23 December 2026)", url: `${ENGINE}/v0.6.0/README.md#speed`, at: "v0.6.0" },
  b060m: { label: "docs/bench.md after v0.6.0, “Nothing slower on BF16 and FP8: 0.6.0 against v0.5.0” (23 December 2026)", url: `${ENGINE}/${DOCS_AFTER_060}/docs/bench.md#nvfp4-weights-receipts-of-060s-code`, at: DOCS_AFTER_060 },
  vbf16: { label: "docs/bench.md at v0.6.0, “vLLM on the same machine”, BF16 (8 December 2026)", url: `${ENGINE}/v0.6.0/docs/bench.md#bf16-m4a-8-december-2026`, at: "v0.6.0" },
  vfp8: { label: "docs/bench.md at v0.6.0, “vLLM on the same machine”, FP8 KV cache and FP8 activations (17 December 2026)", url: `${ENGINE}/v0.6.0/docs/bench.md#fp8-kv-cache-and-fp8-activations-040-17-december-2026`, at: "v0.6.0" },
  vnvfp4: { label: "docs/bench.md after v0.6.0, “vLLM on the same machine”, NVFP4 weights (23 December 2026)", url: `${ENGINE}/${DOCS_AFTER_060}/docs/bench.md#nvfp4-weights-060-23-december-2026`, at: DOCS_AFTER_060 },
} satisfies Record<string, Source>;
export type SourceId = keyof typeof SOURCES;

/** A published figure, as printed in its source (a range "a–b" when the source gives two runs and no single value). */
export interface Figure { v: string; src: SourceId }
/** `null`: no figure was published for this line at this release. */
export type Cell = Figure | null;

export const ROWS = [
  { id: "ttft4k", label: "First token, 4,000-token prompt, cold", unit: "s" },
  { id: "ttft32k", label: "First token, 32,000-token prompt, cold", unit: "s" },
  { id: "b1short", label: "One request, short prompt", unit: "tokens/s" },
  { id: "b1_4k", label: "One request, at 4K context", unit: "tokens/s" },
  { id: "b1_32k", label: "One request, at 32K context", unit: "tokens/s" },
  { id: "b4_1k", label: "4 requests at 1K context, in total", unit: "tokens/s" },
  { id: "b4_4k", label: "4 requests at 4K context, in total", unit: "tokens/s" },
  { id: "b8_1k", label: "8 requests at 1K context, in total", unit: "tokens/s" },
  { id: "b8_4k", label: "8 requests at 4K context, in total", unit: "tokens/s" },
] as const;
export type RowId = (typeof ROWS)[number]["id"];

export interface Column {
  /** The column head: a release ("0.4.0") or an engine and version ("vLLM 0.35.0"). */
  head: string;
  /** The release date, or for vLLM the day it was measured. */
  date: string;
  /** What this column is, when the head alone does not say it. */
  note?: string;
  cells: Record<RowId, Cell>;
}

export interface SpeedTable {
  id: string;
  title: string;
  checkpoint: string;
  text: string;
  columns: Column[];
}

const f = (v: string, src: SourceId): Figure => ({ v, src });
const nm = null;

// Release dates: the GitHub releases of torclm/torclm.
const D = { "0.1.0": "6 Dec 2026", "0.2.0": "8 Dec 2026", "0.3.0": "12 Dec 2026", "0.4.0": "18 Dec 2026", "0.5.0": "20 Dec 2026", "0.6.0": "23 Dec 2026" };

const BF16_060: Record<RowId, Cell> = {
  ttft4k: f("0.981", "b060"), ttft32k: f("13.54", "b060"), b1short: f("14.63", "b060"), b1_4k: f("14.13", "b060m"), b1_32k: f("10.87", "b060"),
  b4_1k: f("55.63", "b060"), b4_4k: f("49.54", "b060m"), b8_1k: f("105.24", "b060"), b8_4k: f("85.9", "r060"),
};
const QWEN_FP8_060: Record<RowId, Cell> = {
  ttft4k: f("0.722", "b060"), ttft32k: f("11.56", "b060"), b1short: f("26.81", "b060"), b1_4k: f("25.37", "b060m"), b1_32k: f("19.22", "b060"),
  b4_1k: f("94.86", "b060"), b4_4k: f("86.1", "b060"), b8_1k: f("169.11", "b060"), b8_4k: f("140.7", "b060"),
};
const NVIDIA_FP8_060: Record<RowId, Cell> = {
  ttft4k: f("0.74–0.76", "r060"), ttft32k: f("11.83", "b060"), b1short: f("26.79", "b060"), b1_4k: f("25.40", "b060m"), b1_32k: f("19.22", "b060"),
  b4_1k: f("95.10", "b060"), b4_4k: f("86.22", "b060m"), b8_1k: f("169.13", "b060"), b8_4k: f("140.2", "r060"),
};
const W4A16_060: Record<RowId, Cell> = {
  ttft4k: f("1.141", "b060"), ttft32k: f("14.85", "b060"), b1short: f("38.87", "b060"), b1_4k: f("36.01", "b060"), b1_32k: f("24.62", "b060"),
  b4_1k: f("108.7", "b060"), b4_4k: f("96.3", "b060"), b8_1k: f("174.9", "b060"), b8_4k: f("144.6", "b060"),
};
const W4A4_060: Record<RowId, Cell> = {
  ttft4k: f("0.849", "b060"), ttft32k: f("12.62", "b060"), b1short: f("38.29", "b060"), b1_4k: f("35.79", "b060"), b1_32k: f("24.58", "b060"),
  b4_1k: f("108.9", "b060"), b4_4k: f("96.4", "b060"), b8_1k: f("175.3", "b060"), b8_4k: f("144.6", "b060"),
};

/** Version to version, one table a weight format (FP8: one a checkpoint). */
export const RELEASES: SpeedTable[] = [
  {
    id: "bf16",
    title: "BF16",
    checkpoint: "Qwen/Qwen3-8B",
    text: "The reference model, in every release. Most of the gain came in 0.2.0, with tensor-core attention for prompts; decode has stayed close to the memory's limit, with a small gain from CUDA graphs in 0.5.0.",
    columns: [
      {
        head: "0.1.0", date: D["0.1.0"], note: "The release checks, two passes: a range gives both.",
        cells: { ttft4k: f("1.55–1.56", "c010"), ttft32k: nm, b1short: f("14.14–14.16", "c010"), b1_4k: f("13.82", "c010"), b1_32k: nm, b4_1k: f("54.36–54.43", "c010"), b4_4k: nm, b8_1k: f("102.0–102.1", "c010"), b8_4k: nm },
      },
      {
        head: "0.2.0", date: D["0.2.0"],
        cells: { ttft4k: f("0.96", "r020"), ttft32k: f("13.3", "r020"), b1short: f("14.41", "r020"), b1_4k: f("13.88", "r020"), b1_32k: nm, b4_1k: f("54.4", "r020"), b4_4k: nm, b8_1k: f("103.0", "r020"), b8_4k: nm },
      },
      {
        head: "0.3.0", date: D["0.3.0"],
        cells: { ttft4k: f("0.988", "b030"), ttft32k: f("13.50", "b030"), b1short: f("14.55", "b030"), b1_4k: f("14.02", "b030"), b1_32k: nm, b4_1k: f("55.0", "b030"), b4_4k: f("49.2", "b030"), b8_1k: f("104.4", "b030"), b8_4k: f("85.6", "b030") },
      },
      {
        head: "0.4.0", date: D["0.4.0"], note: "The 0.4.0 binary, measured on 20 December as the baseline for 0.5.0 (0.4.0's own receipts covered the FP8 checkpoints).",
        cells: { ttft4k: f("0.966", "b050"), ttft32k: f("13.33", "b050"), b1short: f("14.43", "b050"), b1_4k: f("13.93", "b050"), b1_32k: f("10.76", "b050"), b4_1k: f("55.2", "b050"), b4_4k: f("48.84", "b050"), b8_1k: f("103.8", "b050"), b8_4k: f("85.0", "b050") },
      },
      {
        head: "0.5.0", date: D["0.5.0"],
        cells: { ttft4k: f("0.967", "b050"), ttft32k: f("13.36", "b050"), b1short: f("14.65", "b050"), b1_4k: f("14.13", "b050"), b1_32k: f("10.88", "b050"), b4_1k: f("55.5", "b050"), b4_4k: f("49.56", "b050"), b8_1k: f("105.4", "b050"), b8_4k: f("86.2", "b050") },
      },
      { head: "0.6.0", date: D["0.6.0"], cells: BF16_060 },
    ],
  },
  {
    id: "fp8-qwen",
    title: "FP8, Qwen's checkpoint",
    checkpoint: "Qwen/Qwen3-8B-FP8",
    text: "Served since 0.3.0, with the weights in FP8 and everything else in BF16. From 0.4.0 the defaults also keep the KV cache in FP8 and multiply prompts with FP8 activations: prompts got faster, and batches at longer contexts too.",
    columns: [
      {
        head: "0.3.0", date: D["0.3.0"], note: "Two runs: a range gives both.",
        cells: { ttft4k: f("1.005", "b030"), ttft32k: f("13.61–13.79", "b030"), b1short: f("26.47", "b030"), b1_4k: f("24.64", "b030"), b1_32k: nm, b4_1k: f("95.3", "b030"), b4_4k: f("77.0", "b030"), b8_1k: f("160.9", "b030"), b8_4k: f("119.8", "b030") },
      },
      {
        head: "0.4.0", date: D["0.4.0"],
        cells: { ttft4k: f("0.707", "b040"), ttft32k: f("11.47", "b040"), b1short: f("25.83", "b040"), b1_4k: f("24.51", "b040"), b1_32k: f("18.59", "b040"), b4_1k: f("94.8", "b040"), b4_4k: f("83.1", "b040"), b8_1k: f("165.9", "b040"), b8_4k: f("136.9", "b040") },
      },
      {
        head: "0.5.0", date: D["0.5.0"],
        cells: { ttft4k: f("0.708", "b050"), ttft32k: f("11.46", "b050"), b1short: f("26.79", "b050"), b1_4k: f("25.34", "b050"), b1_32k: f("19.20", "b050"), b4_1k: f("94.9", "b050"), b4_4k: f("86.0", "b050"), b8_1k: f("169.0", "b050"), b8_4k: f("140.3", "b050") },
      },
      { head: "0.6.0", date: D["0.6.0"], cells: QWEN_FP8_060 },
    ],
  },
  {
    id: "fp8-nvidia",
    title: "FP8, NVIDIA's checkpoint",
    checkpoint: "nvidia/Qwen3-8B-FP8",
    text: "The same releases and defaults as Qwen's checkpoint, except that from 0.4.0 the qkv projection keeps BF16 activations.",
    columns: [
      {
        head: "0.3.0", date: D["0.3.0"], note: "Two runs: a range gives both.",
        cells: { ttft4k: f("1.006–1.008", "b030"), ttft32k: f("13.64", "b030"), b1short: f("26.52", "b030"), b1_4k: f("24.60", "b030"), b1_32k: nm, b4_1k: f("95.3", "b030"), b4_4k: f("77.0", "b030"), b8_1k: f("161.0", "b030"), b8_4k: f("119.7", "b030") },
      },
      {
        head: "0.4.0", date: D["0.4.0"],
        cells: { ttft4k: f("0.740", "b040"), ttft32k: f("11.73", "b040"), b1short: f("25.82", "b040"), b1_4k: f("24.52", "b040"), b1_32k: f("18.64", "b040"), b4_1k: f("94.9", "b040"), b4_4k: f("83.2", "b040"), b8_1k: f("163.8", "b040"), b8_4k: f("137.0", "b040") },
      },
      {
        head: "0.5.0", date: D["0.5.0"],
        cells: { ttft4k: f("0.743", "b050"), ttft32k: f("11.73", "b050"), b1short: f("26.81", "b050"), b1_4k: f("25.35", "b050"), b1_32k: f("19.20", "b050"), b4_1k: f("95.0", "b050"), b4_4k: f("86.1", "b050"), b8_1k: f("169.3", "b050"), b8_4k: f("140.3", "b050") },
      },
      { head: "0.6.0", date: D["0.6.0"], note: "The 4K first token read 0.762 s, then 0.740 s on a recheck the same day.", cells: NVIDIA_FP8_060 },
    ],
  },
  {
    id: "nvfp4",
    title: "NVFP4",
    checkpoint: "nvidia/Qwen3-8B-NVFP4",
    text: "New in 0.6.0, so one release so far. W4A16 is the default: the weights are turned back into BF16 in the kernels. W4A4 (--gemm-a fp4) also multiplies prompts with FP4 activations; decode is the same in both.",
    columns: [
      { head: "0.6.0, W4A16", date: D["0.6.0"], note: "The default.", cells: W4A16_060 },
      { head: "0.6.0, W4A4", date: D["0.6.0"], note: "With --gemm-a fp4.", cells: W4A4_060 },
    ],
  },
];

export interface VllmRun {
  /** The table (checkpoint) this vLLM run belongs to: a `RELEASES` id. */
  table: string;
  /** What vLLM computes, and how it differs from TorcLM's run. */
  differs: string;
  /** Where TorcLM is ahead and where it is behind, plainly. */
  reading: string;
  column: Column;
}

/** vLLM, per checkpoint: the newest vLLM figures published for it, from their dated run. */
export const VLLM: VllmRun[] = [
  {
    table: "bf16",
    differs: "Measured on 8 December 2026, with the settings of vLLM's DGX Spark article and its defaults (FlashAttention, CUDA graphs, prefix caching, torch.compile). Both engines compute in BF16, KV cache included. Its figures are from that day; TorcLM's same-day figures are the 0.2.0 column. † Four and eight requests at 1K and 4K: vLLM's identical prompt copies could share their KV cache through its prefix cache, while TorcLM's bench gave each copy its own, so vLLM's figures on those rows are likely flattered, by an amount not yet measured. A re-run with a unique prompt per copy is planned. Short-prompt and one-request rows are not affected.",
    reading: "On the same day, vLLM reached the first token sooner than TorcLM 0.2.0, by about 1.1 times at 4K and 1.3 times at 32K, and decoded batches 5 to 9 % faster (eight requests at 1K: 112.0 against 103.0 tokens/s); TorcLM was a little faster for one request. 0.2.0 did not measure batches at 4K: against 0.6.0, eight requests at 4K are where vLLM leads most (105.8 against 85.9 tokens/s).",
    column: {
      head: "0.34.0", date: "8 Dec 2026",
      cells: { ttft4k: f("0.843", "vbf16"), ttft32k: f("10.21", "vbf16"), b1short: f("13.95", "vbf16"), b1_4k: f("13.45", "vbf16"), b1_32k: nm, b4_1k: f("57.0", "vbf16"), b4_4k: f("54.9", "vbf16"), b8_1k: f("112.0", "vbf16"), b8_4k: f("105.8", "vbf16") },
    },
  },
  {
    table: "fp8-qwen",
    differs: "Measured on 17 December 2026 with --kv-cache-dtype fp8. Both engines keep the KV cache in FP8 (TorcLM's default on FP8 checkpoints since 0.4.0) and multiply prompts with FP8 activations, but with other scales, kernels and rounding points, so they do not compute the same numbers. Its figures are from that day; TorcLM's same-day figures are the 0.4.0 column. † Four and eight requests at 1K and 4K: vLLM's identical prompt copies could share their KV cache through its prefix cache, while TorcLM's bench gave each copy its own, so vLLM's figures on those rows are likely flattered, by an amount not yet measured. A re-run with a unique prompt per copy is planned. Short-prompt and one-request rows are not affected.",
    reading: "On the same day, vLLM reached the first token sooner than TorcLM 0.4.0, by about 1.3 times at 4K and 1.5 times at 32K, and decoded eight requests faster, most at 4K (175.2 against 136.9 tokens/s; 140.7 in 0.6.0). TorcLM is faster for one request, and a little ahead with four requests at 1K; at 4K, vLLM leads with four requests too.",
    column: {
      head: "0.35.0", date: "17 Dec 2026",
      cells: { ttft4k: f("0.562", "vfp8"), ttft32k: f("7.81", "vfp8"), b1short: f("22.6", "vfp8"), b1_4k: f("22.0", "vfp8"), b1_32k: f("18.2", "vfp8"), b4_1k: f("92.6", "vfp8"), b4_4k: f("90.4", "vfp8"), b8_1k: f("182.7", "vfp8"), b8_4k: f("175.2", "vfp8") },
    },
  },
  {
    table: "fp8-nvidia",
    differs: "Measured on 17 December 2026 with --kv-cache-dtype fp8 and the checkpoint's static input scales; TorcLM computes its own scales, and keeps BF16 activations on the qkv projection. Both keep the KV cache in FP8. Its figures are from that day; TorcLM's same-day figures are the 0.4.0 column. † Four and eight requests at 1K and 4K: vLLM's identical prompt copies could share their KV cache through its prefix cache, while TorcLM's bench gave each copy its own, so vLLM's figures on those rows are likely flattered, by an amount not yet measured. A re-run with a unique prompt per copy is planned. Short-prompt and one-request rows are not affected.",
    reading: "vLLM is ahead on almost every line: the first token 1.6 to 1.7 times sooner than TorcLM 0.4.0 on the same day, eight requests at 4K over a third faster (187.5 against 137.0 tokens/s; 140.2 in 0.6.0), one request at 32K a few percent faster. TorcLM is ahead for one request after a short prompt and at 4K.",
    column: {
      head: "0.35.0", date: "17 Dec 2026",
      cells: { ttft4k: f("0.477", "vfp8"), ttft32k: f("7.08", "vfp8"), b1short: f("24.9", "vfp8"), b1_4k: f("24.2", "vfp8"), b1_32k: f("19.9", "vfp8"), b4_1k: f("102.6", "vfp8"), b4_4k: f("99.9", "vfp8"), b8_1k: f("199.3", "vfp8"), b8_4k: f("187.5", "vfp8") },
    },
  },
  {
    table: "nvfp4",
    differs: "Measured on 23 December 2026. vLLM multiplies FP4 weights by FP4 activations, so it is closest to TorcLM's W4A4; TorcLM's default, W4A16, multiplies BF16 activations. Both keep the KV cache in FP8: TorcLM's auto chooses an FP8 KV cache on FP8 and NVFP4 checkpoints (and a BF16 one on BF16 checkpoints, FP8 being opt-in there). Its figures are from that day; TorcLM's are from 22 and 23 December. † Four and eight requests at 1K and 4K: vLLM's identical prompt copies could share their KV cache through its prefix cache, while TorcLM's bench gave each copy its own, so vLLM's figures on those rows are likely flattered, by an amount not yet measured. A re-run with a unique prompt per copy is planned. Short-prompt and one-request rows are not affected.",
    reading: "One request after a short prompt is level. Everywhere else vLLM is ahead: the first token about three times sooner at 4K than W4A16 (more than twice as soon as W4A4), one request at 4K 3 % faster, one request at 32K 12 % faster, and batches 1.5 times (four requests) and 1.8 times (eight) as fast at 1K, 1.6 and 2.1 times at 4K. Batched decode and prompts are where TorcLM has the most ground to cover.",
    column: {
      head: "0.35.0", date: "23 Dec 2026",
      cells: { ttft4k: f("0.363", "vnvfp4"), ttft32k: f("6.19", "vnvfp4"), b1short: f("39.0", "vnvfp4"), b1_4k: f("37.2", "vnvfp4"), b1_32k: f("27.5", "vnvfp4"), b4_1k: f("164.5", "vnvfp4"), b4_4k: f("156.9", "vnvfp4"), b8_1k: f("321.5", "vnvfp4"), b8_4k: f("298.0", "vnvfp4") },
    },
  },
];

/** The rows the vLLM prefix-cache note (†) covers. */
export const VLLM_SHARED_PREFIX_ROWS: string[] = ["b4_1k", "b4_4k", "b8_1k", "b8_4k"];

/** One table a checkpoint: TorcLM's releases, then vLLM. */
export interface ModelTable extends SpeedTable { vllm: VllmRun[] }
export const MODELS: ModelTable[] = RELEASES.map((t) => ({ ...t, vllm: VLLM.filter((v) => v.table === t.id) }));

/** Lower is better for time to first token (seconds), higher for throughput. */
export const lowerIsBetter = (row: RowId) => row.startsWith("ttft");
/** A figure's value for ranking: a range "a–b" counts as its midpoint (no range is near a row's best). */
const valueOf = (v: string) => { const [a, b] = v.split("–").map(Number); return b === undefined ? a : (a + b) / 2; };
/** The columns holding a row's best figure (all of them on a tie); empty when the row has fewer than two figures. */
export function bestOf(row: RowId, columns: Column[]): Set<number> {
  const vals = columns.map((c, i) => [i, c.cells[row] ? valueOf(c.cells[row]!.v) : null] as const).filter(([, v]) => v !== null) as [number, number][];
  if (vals.length < 2) return new Set();
  const best = lowerIsBetter(row) ? Math.min(...vals.map(([, v]) => v)) : Math.max(...vals.map(([, v]) => v));
  return new Set(vals.filter(([, v]) => v === best).map(([i]) => i));
}

export const BENCH_DOC = `${ENGINE}/v0.6.0/docs/bench.md`;
export const VLLM_DOC = `${ENGINE}/v0.6.0/docs/bench.md#vllm-on-the-same-machine-for-information`;

/** The sources a table cites, in order of first use. */
export function sourcesOf(columns: Column[]): SourceId[] {
  const seen: SourceId[] = [];
  for (const c of columns) for (const r of ROWS) { const x = c.cells[r.id]; if (x && !seen.includes(x.src)) seen.push(x.src); }
  return seen;
}

/** Fails the build if a figure has no source, an unknown one, or does not read as a published number. */
export function checkBenchSources(): number {
  let n = 0;
  const tables: { id: string; columns: Column[] }[] = [...RELEASES, ...VLLM.map((v) => ({ id: `vllm-${v.table}`, columns: [v.column] }))];
  for (const t of tables) {
    for (const c of t.columns) {
      for (const r of ROWS) {
        if (!(r.id in c.cells)) throw new Error(`benchmarks: ${t.id} ${c.head}: no cell for ${r.id}`);
        const x = c.cells[r.id];
        if (x === null) continue;
        const s = (SOURCES as Record<string, Source>)[x.src];
        if (!s || !s.url.startsWith("https://")) throw new Error(`benchmarks: ${t.id} ${c.head} ${r.id}: figure ${x.v} has no source`);
        if (!/^\d+(\.\d+)?(–\d+(\.\d+)?)?$/.test(x.v)) throw new Error(`benchmarks: ${t.id} ${c.head} ${r.id}: "${x.v}" is not a figure as printed`);
        n++;
      }
    }
  }
  return n;
}
