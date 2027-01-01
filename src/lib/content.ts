// Every fact on the page, in one place. Sources: the engine's README, CHANGELOG, release notes and docs/roadmap.md
// (github.com/torclm/torclm). Speed figures are the README's; keep them in step with it.
export const VERSION = "0.8.0";
const MINOR = VERSION.split(".").slice(0, 2).join(".");
export const GITHUB = "https://github.com/torclm/torclm";
export const RELEASE = `https://github.com/torclm/torclm/releases/tag/v${VERSION}`;
export const SERVING = "https://github.com/torclm/torclm/blob/main/docs/serving.md";
export const QWEN3 = "https://github.com/torclm/torclm/blob/main/docs/qwen3.md";
export const IMAGE = "ghcr.io/torclm/torclm";
export const ROADMAP = "https://github.com/torclm/torclm/blob/main/docs/roadmap.md";
export const DESIGN = "https://github.com/torclm/torclm/blob/main/docs/design.md";
export const TAGLINE = "Tokens On Rust and CUDA, for language models";
export const BOOK = "TorcLM: Building an LLM Inference Engine in Rust for the DGX Spark";
export const WHAT =
  "TorcLM is an open-source inference engine in Rust and CUDA, written for the NVIDIA DGX Spark. Version 0.8 serves Qwen3 through the OpenAI API, with batching and a prefix cache, so a coding agent like OpenCode works against it from start to finish. Qwen3-8B also runs from its FP8 checkpoints, about 1.8 times as fast in decode, with an FP8 KV cache that holds twice the context in the same memory. Qwen3-8B with NVFP4 weights, from nvidia/Qwen3-8B-NVFP4, decodes faster still: 40.4 tokens/s for one request, and 307.6 in total for eight, with 6.41 GB of weights. Speculative decoding is an option: n-gram drafts or an EAGLE-3 head, whose FP8 drafter makes a chat reply 11 to 19 % faster than in 0.7.0, with the same greedy reply, token for token.";

export const STEPS = [
  { title: "Pull the image", cmd: `$ docker pull ${IMAGE}:${VERSION}`, note: "The release's binary and nothing else, with signed provenance and an SBOM." },
  { title: "Fetch the model", cmd: "$ hf download Qwen/Qwen3-8B", note: "With the Hugging Face CLI, into your Hugging Face cache, once. The container reads it from there, read-only." },
  {
    title: "Serve it",
    cmd: `$ docker run --rm --gpus all \\
    -e HF_HUB_CACHE=/hf/hub \\
    -v "$HOME/.cache/huggingface/hub:/hf/hub:ro" \\
    -p 127.0.0.1:8000:8000 \\
    ${IMAGE}:${VERSION} \\
    serve --model Qwen/Qwen3-8B --offline --host 0.0.0.0`,
    note: "The port stays on this machine, so no key is needed. docker stop ends the server cleanly.",
  },
  { title: "Point your agent at it", cmd: "http://127.0.0.1:8000/v1", note: "In OpenCode or any OpenAI client: this base URL and the model Qwen/Qwen3-8B. Serving other machines? Add a key first: see the docs." },
];

export const SERVES: { k: string; v: string; code?: string }[] = [
  { k: "API", v: "OpenAI Chat Completions, streamed or not. Tool calls and reasoning come back in their own fields." },
  { k: "SERVING", v: "Up to 8 requests at once, with continuous batching, chunked prefill and a paged KV cache." },
  { k: "PREFIX CACHE", v: "On by default: an agent's long prompt is read once, not at every turn." },
  { k: "CONTEXT", v: "40,960 tokens; up to 131,072 with YaRN, on request. The default KV pool holds 254,192 tokens with an FP8 cache, 131,072 with a BF16 one." },
  { k: "WEIGHTS", v: "BF16; FP8 for Qwen3-8B from Qwen/Qwen3-8B-FP8 and nvidia/Qwen3-8B-FP8; NVFP4 from nvidia/Qwen3-8B-NVFP4, as published. NVFP4 runs W4A16 by default, bit for bit the checkpoint's dequantized BF16 copy; W4A4 on the FP4 tensor cores is an opt-in, `--gemm-a fp4`. NVIDIA's 14B and 32B NVFP4 checkpoints and Red Hat's NVFP4 files run in W4A16." },
  { k: "PRECISION", v: "Prompt attention rounds its weights to BF16, held to references made with the same rounding. On the FP8 checkpoints the KV cache is FP8 too, and prompts multiply FP8 activations (W8A8; NVIDIA's keeps qkv on BF16 activations), each held to its own references. On the NVFP4 checkpoint the KV cache is FP8 and prompts keep BF16 activations (W4A16); --gemm-a fp4 multiplies FP4 activations (W4A4), held to its own references. The BF16 checkpoint stays BF16; --kv-cache-dtype fp8 is an opt-in there. --exact keeps 0.1.0's FP32 attention and BF16 everywhere else.", code: "--exact" },
  { k: "SPECULATION", v: "Off by default. --speculative-config takes vLLM's keys: n-gram drafts from the prompt and the reply, or the EAGLE-3 head RedHatAI/Qwen3-8B-speculator.eagle3, whose projections are quantized to FP8 when it loads (\"draft_weights\": \"bf16\" gives 0.7.0's drafter back). A greedy reply is the same, token for token, as without it; sampled requests speculate too, and gain less.", code: "--speculative-config" },
  { k: "SAMPLING", v: "Temperature, top-k, top-p, presence and frequency penalties, and a seed. With --reproducible, the same reply bit for bit.", code: "--reproducible" },
  { k: "NOT YET", v: "The Responses and Anthropic Messages APIs (M6). Grammars (M6). Faster long prompts and first tokens (0.9.0). Drafts from the EAGLE-3 head's own distribution for sampled requests, and its draft pass in the CUDA graph: both were built and did not help. Overlapped scheduling, which waits for a sampler on the GPU." },
];

export const MODELS_NOW = [
  { name: "Qwen3-8B", state: "Checked against transformers", note: "The reference model: tuned and measured; about 36 GB at the server's defaults." },
  { name: "Qwen3-8B-FP8, Qwen's and NVIDIA's", state: "Checked against transformers", note: "Each against its own references, alone and batched. 9.44 GB of weights instead of 16.38, and a KV cache that holds 254,192 tokens in 18 GiB. Each also runs with the EAGLE-3 head." },
  { name: "Qwen3-8B-NVFP4, NVIDIA's", state: "Checked against transformers", note: "W4A16 by default, bit for bit its dequantized BF16 copy; W4A4 (--gemm-a fp4) against its own references. 6.41 GB of weights. Each also runs with the EAGLE-3 head." },
  { name: "Qwen3-14B and 32B NVFP4, NVIDIA's; Red Hat's NVFP4 files", state: "Runs", note: "W4A16. They load, answer and call tools, without references of their own. 22 and 10.5 tokens/s for one request on NVIDIA's 14B and 32B." },
  { name: "Qwen3-4B", state: "Checked against transformers", note: "Under its own tolerances. Under --exact, the comparison and its batching check pass." },
  { name: "Qwen3 0.6B, 1.7B, 4B-Instruct-2507, 14B, 32B", state: "Runs", note: "They load, answer and call tools; not compared with a reference yet." },
];
export const MODELS_NEXT = [
  { name: "Qwen3.8-27B", state: "Planned · M5", note: "Gated DeltaNet layers and FP8 GEMMs." },
  { name: "Qwen4-35B-A3B", state: "Planned", note: "Mixture of experts." },
  { name: "Inkling 2 Mini", state: "Planned · M7", note: "Mixture of experts in NVFP4, with its drafter head." },
];

export const FIGURES = [
  { v: "307.4", unit: "tokens/s", what: "Eight requests decoding after a short prompt, in total, nvidia/Qwen3-8B-NVFP4 with --gemm-a fp4 (W4A4). In 0.7.0: 189.8. Four requests: 158.9, from 118.5." },
  { v: "4.3", unit: "×", what: "One code edit with n-gram drafts (k 8), Qwen/Qwen3-8B-FP8: 118.4 tokens/s instead of 27.5, as in 0.7.0. Free text gains nothing from n-gram drafts." },
  { v: "63.8", unit: "tokens/s", what: "One chat reply with the EAGLE-3 head (k 3) and its FP8 drafter, nvidia/Qwen3-8B-NVFP4. In 0.7.0: 53.7. Qwen/Qwen3-8B-FP8: 50.2, from 43.3." },
];
export const FIGURES_NOTE =
  "DGX Spark, Qwen3-8B, torclm bench on 31 December 2026 and 1 January 2027, CI idle and nothing else on the GPU, A-B-B-A against the 0.7.0 build. The W4A4 and EAGLE-3 figures are 0.8.0's; the n-gram figure is 0.7.0's, which 0.8.0 leaves unchanged (-0.5 % to +0.2 %). Greedy replies, the same tokens with speculation on and off. With speculation off, nothing is slower than 0.7.0 beyond noise on any of 56 lines; BF16 decodes as in 0.7.0. Missed: the FP8 drafter's pass takes 1.51 to 1.67 ms on NVFP4, against 1.5 ms planned; the start-up memory plan misses its 2 % bound on a whole load of Qwen3-8B-FP8 with the drafter (+3.5 to 4.4 %). See the changelog.";

export type State = "done" | "released" | "next" | "planned";
export const MILESTONES: { id: string; name: string; state: State; label?: string }[] = [
  { id: "M0", name: "Toolchain spike", state: "done" },
  { id: "M1", name: "Public repository and foundations", state: "done" },
  { id: "M2", name: "Qwen3-8B, correct", state: "done" },
  { id: "M3", name: "Serving: the first release", state: "done", label: "Done: 0.1.0" },
  { id: "M4", name: "Qwen3-8B, fast", state: "released", label: `Faster drafts released: ${VERSION}` },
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
  { title: "No black box.", text: "Every subsystem has a short design note, and every milestone a walkthrough a person can follow." },
];

// The docs page (/docs/): `torclm serve`'s options and a few verified commands. Source: docs/serving.md, the README's
// "Install" and "Run", docs/qwen3.md, docs/bench.md and the CHANGELOG, at the release's tag. Text between backticks renders as code.
export const IMAGE_TAGS = [
  { tags: [VERSION, MINOR, "latest"], what: "On a distroless base, no shell." },
  { tags: [`${VERSION}-ubuntu24.04`, `${MINOR}-ubuntu24.04`, "latest-ubuntu24.04"], what: "On Ubuntu 24.04, with a shell. The same binary." },
];

export const OPTIONS: { name: string; def: string; what: string }[] = [
  { name: "`<model>` or `--model`", def: "required", what: "A folder, or a Hugging Face hub id such as `Qwen/Qwen3-8B`, looked up in the Hugging Face cache first and downloaded into it if missing." },
  { name: "`--revision`, `--offline`", def: "`main`, off", what: "For a hub id: the branch, tag or commit; `--offline` uses the cache only." },
  { name: "`--host`, `--port`", def: "`127.0.0.1`, `8000`", what: "Where to listen. TorcLM stays on loopback unless told otherwise." },
  { name: "`--allowed-host`", def: "none", what: "A host name clients reach the server by (repeatable). Every request's `Host` header is checked, against DNS rebinding." },
  { name: "`--served-model-name`", def: "the id or the folder's name", what: "The model's name in the API." },
  { name: "`--api-key`", def: "none", what: "The key every `/v1/` route then requires. `TORCLM_API_KEY` does the same and does not show in the process list." },
  { name: "`--max-model-len`", def: "the model's positions (40,960 for Qwen3)", what: "Tokens one request holds, prompt and reply. `128k` is 128,000 and `128K` is 131,072. Past 40,960 it needs YaRN." },
  { name: "`--kv-cache-memory-bytes`", def: "`18Gi`", what: "Bytes of the KV pool. It must hold at least one request of `--max-model-len`. Wins over `--gpu-memory-utilization`." },
  { name: "`--gpu-memory-utilization`", def: "not set", what: "A fraction in (0, 1] of the machine's memory for weights, pool and workspace; the pool gets what is left." },
  { name: "`--hf-overrides`", def: "none", what: "A JSON object changing the model's configuration. Only YaRN is implemented; any other key is refused, naming it." },
  { name: "`--override-generation-config`", def: "none", what: "A JSON object: `max_new_tokens` (the output cap), and `temperature`, `top_p`, `top_k`, `presence_penalty`, `frequency_penalty` as defaults. A request's own values still win." },
  { name: "`--max-num-seqs`", def: "`8`", what: "Requests running at once. More wait; they are not refused." },
  { name: "`--max-num-batched-tokens`", def: "`2048`", what: "Rows one step computes at most." },
  { name: "`--long-prefill-token-threshold`", def: "`512`", what: "Rows of a prompt chunk while another request runs. A prompt alone is not cut." },
  { name: "`--reproducible`", def: "off", what: "The same reply, bit for bit, whatever runs beside it. Costs 18 to 21 % of one request's decode speed (measured on 0.1.0)." },
  { name: "`--exact`", def: "off", what: "Every lossy precision choice off: prompt attention keeps its weights in FP32 (`attention_p=f32`), as in 0.1.0, and the KV cache and the activations stay BF16. Independent of `--reproducible`. Refused together with `--kv-cache-dtype fp8` or `--gemm-a fp8`." },
  { name: "`--kv-cache-dtype`", def: "`auto`", what: "The KV cache's type: `auto`, `bf16` or `fp8`. `auto` gives FP8 to the FP8 and NVFP4 checkpoints and BF16 to the BF16 one, where `fp8` is an opt-in." },
  { name: "`--gemm-a`", def: "`auto`", what: "The activations a prompt's GEMM multiplies quantized weights with: `auto`, `bf16`, `fp8`, `fp8:keep=<projection>` or `fp4`. `auto` follows the weight format (FP8 activations on FP8 weights, BF16 on NVFP4); `fp4` (W4A4) needs NVIDIA's NVFP4 files. Decode batches of up to 16 rows keep BF16 activations; under `fp4`, decode rows of 1 to 16 run on the tensor-core kernel since 0.8.0." },
  { name: "`--speculative-config`", def: "off", what: "Speculative decoding, as a JSON object with vLLM's keys: `{\"method\": \"ngram\", \"num_speculative_tokens\": 8}` (n-gram drafts; `prompt_lookup_min` and `prompt_lookup_max`, defaults 2 and 4), or `{\"method\": \"eagle3\", \"model\": \"RedHatAI/Qwen3-8B-speculator.eagle3\", \"num_speculative_tokens\": 3}`. `num_speculative_tokens` from 1 to 15. With `eagle3`, `draft_weights` is `fp8` (the default since 0.8.0: the drafter's projections are quantized when it loads) or `bf16` (0.7.0's drafter). A greedy reply is the plain decoder's, token for token. Any other key, or a value out of range, is refused, naming it." },
  { name: "`--enforce-eager`", def: "off", what: "Launch each decode step's kernels one by one instead of replaying a CUDA graph of the step. The answers are the same, bit for bit." },
  { name: "`--no-pdl`", def: "off", what: "Launch the decode kernels without programmatic dependent launch, each after the one before has finished. The answers are the same, bit for bit." },
  { name: "`--enable-prefix-caching`, `--no-enable-prefix-caching`", def: "on", what: "The prefix cache: a conversation's earlier prompt is read once, not at every turn." },
  { name: "`--log-level`", def: "`info`", what: "One line per request on standard error; never a prompt, a reply or a key." },
];
export const OPTIONS_NOTE =
  "The names are vLLM's where the meaning is the same, so a command written for `vllm serve` reads the same way. A few vLLM options are accepted with no effect, so a pasted command still starts, and one start-up line says so: `--enable-auto-tool-choice`, `--tool-call-parser hermes`, `--reasoning-parser qwen3`, `--trust-remote-code`, and, at the value TorcLM already uses and no other, `--dtype auto|bfloat16`, `--tensor-parallel-size 1`, `--block-size 16`, `--enable-chunked-prefill`, `--async-scheduling` and `--no-async-scheduling` (there is no overlapped loop). Any other option is refused.";

export const EXAMPLES: { id: string; title: string; text: string; cmd: string; after?: string }[] = [
  {
    id: "local",
    title: "On this machine",
    text: "The shortest start: the server listens on `127.0.0.1:8000`, so only this machine reaches it. A model missing from the Hugging Face cache is downloaded into it once.",
    cmd: `$ torclm serve --model Qwen/Qwen3-8B`,
    after: "No key is needed while the server stays on this machine. Clients that ask for one can send any value; with no key set, the server checks none.",
  },
  {
    id: "lan",
    title: "On a trusted local network, with a key",
    text: "As soon as other machines can reach the server, give it a key: with none, anyone on the network can use the model, and the server warns at start. Keep it to a network you trust: the server has no per-connection timeouts, so beyond one, put it behind a reverse proxy with timeouts and TLS.",
    cmd: `$ [ -s ~/.torclm-key ] ||
    (umask 077; openssl rand -hex 32 > ~/.torclm-key)
$ export TORCLM_API_KEY="$(cat ~/.torclm-key)"
$ torclm serve --model Qwen/Qwen3-8B --host 0.0.0.0 --port 8000`,
    after: "The first line makes a key once, in `~/.torclm-key`, readable by you only, and keeps it on later runs; `cat ~/.torclm-key` shows it. Clients send `Authorization: Bearer <key>`. Clients that reach the server by a name rather than an IP address need `--allowed-host <name>`.",
  },
  {
    id: "docker",
    title: "With Docker",
    text: "The container does not download models: it reads them from your Hugging Face cache, mounted read-only (the whole `hub` folder, since a snapshot's files are links into its `blobs/`). So fetch the model on the host first, with `hf download` from the Hugging Face CLI. If your cache is not in `~/.cache/huggingface/hub` (you set `HF_HOME` or `HF_HUB_CACHE`), mount that folder instead. With `--offline`, a model missing from the cache stops the server with an error that says to run `hf download`.",
    cmd: `$ hf download Qwen/Qwen3-8B
$ docker run --rm --gpus all \\
    -e HF_HUB_CACHE=/hf/hub \\
    -v "$HOME/.cache/huggingface/hub:/hf/hub:ro" \\
    -p 127.0.0.1:8000:8000 \\
    ${IMAGE}:${VERSION} \\
    serve --model Qwen/Qwen3-8B --offline --host 0.0.0.0`,
    after: "`--host 0.0.0.0` is needed inside the container; the `-p` mapping decides who reaches it. Here it stays on this machine. To serve a trusted local network, write `-p 8000:8000` and give it a key: run the two key lines of the trusted-network example first, and add `-e TORCLM_API_KEY` to `docker run`. `docker stop` ends the server cleanly, and `docker logs` shows its lines.",
  },
  {
    id: "agent",
    title: "A context sized for a coding agent",
    text: "This changes nothing: 40,960 tokens is Qwen3's own context and the server's default, written out so the command says it. A prompt that does not fit is refused with OpenAI's `context_length_exceeded`, which OpenCode answers by compacting the conversation and trying again. The prefix cache, on by default, keeps the agent's long system prompt and tool definitions from one call to the next.",
    cmd: `$ torclm serve --model Qwen/Qwen3-8B --max-model-len 40960`,
  },
  {
    id: "yarn",
    title: "Long contexts, up to 131,072 tokens, with YaRN",
    text: "YaRN changes every position, short prompts included, so it is off unless asked for. vLLM's Qwen3 recipe works unchanged (the JSON is laid out over lines; the shell takes it as it is):",
    cmd: `$ torclm serve Qwen/Qwen3-8B --max-model-len 131072 \\
    --hf-overrides '{
      "rope_parameters": {
        "rope_type": "yarn",
        "factor": 4.0,
        "original_max_position_embeddings": 32768
      },
      "max_position_embeddings": 131072
    }'`,
    after: "Fit the factor to the length you need: 2.0 serves 65,536 tokens, with `--max-model-len 65536` and `max_position_embeddings` set to 65536 or left out. With a BF16 cache, one request of 131,072 tokens fills the default 18 GiB pool, so a second one waits; the FP8 cache's pool holds 254,192 tokens. A long prompt the cache has not seen takes about 13 s at 32,000 tokens and about 2 minutes at 120,000 (45 s and 9 minutes in 0.1.0); the next turn, from the cache, takes seconds.",
  },
  {
    id: "pool",
    title: "A smaller KV pool",
    text: "The pool is a fixed 18 GiB by default, so most of the Spark's shared memory stays with the system. For Qwen3-8B at 40,960 tokens, 6 GiB of BF16 cache still holds one full request: 43,680 tokens, and about 23 GB in all instead of about 36 GB.",
    cmd: `$ torclm serve --model Qwen/Qwen3-8B --kv-cache-memory-bytes 6Gi`,
    after: "The pool must hold one request of `--max-model-len`, or the start is refused with both numbers. Before loading anything, the server checks that weights, pool and workspace fit, and names every figure if they do not.",
  },
  {
    id: "cap",
    title: "A cap on every reply",
    text: "The most tokens any reply gets, and the limit of a request that sets none. A request asking for more is clamped, not refused, and a reply that reaches the limit ends with `finish_reason: \"length\"`.",
    cmd: `$ torclm serve --model Qwen/Qwen3-8B \\
    --override-generation-config '{"max_new_tokens": 4096}'`,
    after: "Start-up prints `output cap: 4096 tokens per reply`. The same option sets default sampling values, for example `'{\"max_new_tokens\": 4096, \"temperature\": 0.7}'`.",
  },
  {
    id: "fp8",
    title: "FP8 weights",
    text: "Qwen3-8B's two FP8 checkpoints are served as published, with no conversion step: `Qwen/Qwen3-8B-FP8` (one scale per 128 × 128 block) and `nvidia/Qwen3-8B-FP8` (one scale per matrix). The weights stay in FP8 in memory and each is turned back into BF16 inside the kernel, as the references do it. With `--exact`, a reply is, bit for bit, the one the checkpoint's dequantized BF16 copy would give.",
    cmd: `$ torclm serve --model Qwen/Qwen3-8B-FP8`,
    after: "Start-up prints the format, `weights fp8 e4m3, 128x128 block scales` or `per-tensor scales`. Since 0.4.0 the KV cache and the prompts' activations are FP8 too, as the next example shows. The KV pool is a fixed 18 GiB by default; size it with `--gpu-memory-utilization` to turn the 7 GB the weights free into cache. Offline, a snapshot fetched by commit needs the same `--revision`. Every other option works as for BF16.",
  },
  {
    id: "fp8-kv",
    title: "FP8 KV cache and FP8 activations",
    text: "On an FP8 checkpoint, `auto` turns both on: the KV cache is stored in FP8, with a scale per position and KV head, and a prompt multiplies FP8 activations by the FP8 weights (W8A8). Qwen's checkpoint takes every projection in FP8; NVIDIA's keeps `qkv` on BF16 activations, the one choice that passed its references. The BF16 checkpoint stays BF16. Decode keeps BF16 activations.",
    cmd: `$ torclm serve --model nvidia/Qwen3-8B-FP8`,
    after: "Start-up says what `auto` chose, here `auto chose kv=fp8 gemm_a=fp8-except-qkv`, then names the pool: `kv cache fp8 e4m3, an FP32 scale per position and KV head: 76,032 bytes a token`, against 147,456 in BF16, so the default 18 GiB pool holds 254,192 tokens instead of 131,072. Each option is a lossy mode with its own references. To turn them off, `--kv-cache-dtype bf16 --gemm-a bf16`, or `--exact`: the results are then 0.3.0's, line for line, at 0.3.0's speed. On the BF16 checkpoint, `--kv-cache-dtype fp8` is an opt-in, with one failing prompt stated in the README.",
  },
  {
    id: "nvfp4",
    title: "NVFP4 weights",
    text: "NVIDIA's NVFP4 checkpoint keeps each weight in four bits, with a scale per 16 values. By default the kernels turn the weights back into BF16 before the same arithmetic as the BF16 kernels (W4A16), so a run is, bit for bit, a run of the checkpoint's dequantized BF16 copy. The KV cache is FP8, as on the FP8 checkpoints.",
    cmd: `$ torclm serve --model nvidia/Qwen3-8B-NVFP4 --gemm-a fp4`,
    after: "`--gemm-a fp4` (W4A4) quantizes prompt activations to NVFP4 and multiplies them on the FP4 tensor cores: a 4,000-token prompt's first token in 0.57 s, against 0.85 in 0.6.0 and 1.16 with W4A16 (0.57 measured on the change's own commit); since 0.8.0 its decode rows run on the tensor-core kernel too: four requests decode at 158.9 tokens/s in total instead of 118.5, eight at 307.4 instead of 189.8, level with W4A16. It is held to its own references, and it is not the default because its end-to-end check is weaker and its bits depend on the batch. Leave the option out for W4A16. Red Hat's NVFP4 files run in W4A16 only.",
  },
  {
    id: "ngram",
    title: "Speculative decoding with n-gram drafts",
    text: "Where a reply copies its prompt, as in a code edit or a field extraction, the engine takes the next ids from an earlier match in the prompt or the reply and checks up to k of them in one step. Nothing is downloaded. A greedy reply is the same, token for token, as without it.",
    cmd: `$ torclm serve --model Qwen/Qwen3-8B-FP8 \\
    --speculative-config '{"method": "ngram", "num_speculative_tokens": 8}'`,
    after: "Start-up prints `speculative: ngram k=8 (2-4)`, and a request's log line ends with its drafted and kept counts. A code edit came 4.2 to 4.4 times as fast on the four checkpoints, field extraction 1.7 to 1.9 times; free text gains nothing, and a sampled chat about 5 %.",
  },
  {
    id: "eagle3",
    title: "Speculative decoding with an EAGLE-3 head",
    text: "For chat and free text, a small draft head trained for Qwen3-8B proposes the next ids from the model's own hidden states. Only `RedHatAI/Qwen3-8B-speculator.eagle3` is fetched from the hub, at a pinned revision and checked against its SHA-256; another drafter is given as a folder.",
    cmd: `$ torclm serve --model Qwen/Qwen3-8B-FP8 \\
    --speculative-config '{"method": "eagle3",
      "model": "RedHatAI/Qwen3-8B-speculator.eagle3",
      "num_speculative_tokens": 3}'`,
    after: "The head's projections are quantized to FP8 when it loads, so it takes 0.40 GB instead of 0.80, counted in the memory plan before anything loads, and the start-up line names the drafter it runs. `\"draft_weights\": \"bf16\"` gives 0.7.0's back. A draft pass takes 1.5 to 1.7 ms instead of 3.6, and a chat reply comes 11 to 19 % faster than in 0.7.0 depending on the checkpoint (NVFP4 53.7 to 63.8 tokens/s). The draft chain still runs outside the CUDA graph: a graphed chain was slower on FP8.",
  },
  {
    id: "exact",
    title: "Exact precision",
    text: "By default, a prompt's attention runs on the tensor cores with its weights rounded to BF16, as FlashAttention does, and the answers are held to references made with the same rounding. Replies can differ from 0.1.0's in their last bits. `--exact` turns every lossy choice off and keeps 0.1.0's FP32 attention and its references.",
    cmd: `$ torclm serve --model Qwen/Qwen3-8B --exact`,
    after: "Start-up prints the configuration: `precision attention_p=bf16 kv=bf16 gemm_a=bf16` by default on BF16 weights, `attention_p=f32 kv=bf16 gemm_a=bf16` under `--exact`. `chat` and `bench` take it too. Long prompts then take 0.1.0's time: about 9 minutes for 120,000 tokens instead of 2.",
  },
  {
    id: "bench",
    title: "Measure the speed",
    text: "`torclm bench` loads the model as `serve` does and runs fixed workloads through the engine: decode with 1, 4 and 8 requests, the time to the first token at 4,000 and 32,000 tokens, and, with `--speculative-config`, reply workloads (`code-edit`, `json-extract`, `free-text`, `chat`) in their own group. Each line has its median, its range and its share of the memory ceiling or the tensor cores' peak, measured a few seconds before.",
    cmd: `$ torclm bench --model Qwen/Qwen3-8B --offline --csv bench.csv \\
    --note "CI idle, nothing else on the GPU"`,
    after: "The header is the receipt: the build and its commit, the checkpoint and its revision, the command line, the device and driver, the precision. `--note` records the machine's state and is printed as given. With YaRN on (`--hf-overrides`), a 120,000-token prompt is timed too. Plan the memory as for `serve`.",
  },
];
