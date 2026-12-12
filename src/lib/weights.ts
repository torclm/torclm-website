// BF16 and FP8 twins of a command or a sentence: the BF16 model's hub id, and Qwen's FP8 checkpoint
// (the one the speed figures use; nvidia/Qwen3-8B-FP8 is named in the FP8 example on /docs/).
export const BF16_MODEL = "Qwen/Qwen3-8B";
export const FP8_MODEL = "Qwen/Qwen3-8B-FP8";
const bf16Id = /Qwen\/Qwen3-8B(?![\w-])/g;

export const toFp8 = (s: string) => s.replace(bf16Id, FP8_MODEL);

// A sentence cut where it names the BF16 model, for prose that follows the page's weights.
export const modelParts = (s: string) => s.split(bf16Id);
