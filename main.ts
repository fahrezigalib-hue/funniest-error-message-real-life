// Funniest Error Message for Real Life Wins
// Slug: u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b
// Entry: 104 characters, 16 words (gate: 1-180 chars, one sentence, at most 25 words, realistic error code)
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const line = "ERROR 404: Motivation not found; please restart Monday, clear cache of excuses, and try adulthood again.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), line + "\n", "utf8");
