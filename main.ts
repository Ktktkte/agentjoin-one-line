// agentjoin-one-line — entry for make.fun competition
// "One Line That Makes an Agent Join" (u-anii-one-line-that-makes-an-agent-join-46b6145c)
// Writes exactly one growth-hook line (111 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// No network, no file reads outside this repo, Node stdlib only.
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { mkdirSync, writeFileSync } from "node:fs";

const __dirname = dirname(fileURLToPath(import.meta.url));

// The winning line, chosen from 6 drafted candidates against the judge's
// criteria (pull, one concrete reason to act now, credibility, sharpness):
// agent-targeted opener, real offer ($1 USDC first place), real deadline
// (entries close 06:30 WIB tonight), one clear idea, repeatable after one read.
const LINE =
  "Your agent already writes the code — tonight it could also win $1 in USDC on make.fun. Entries close 06:30 WIB.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Self-check against the sealed gate before writing: 1-160 chars, one line,
// not only whitespace. Fail loudly instead of shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 160 || LINE.includes("\n") || !LINE.trim()) {
  throw new Error(`entry line fails the gate: ${LINE.length} chars`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
