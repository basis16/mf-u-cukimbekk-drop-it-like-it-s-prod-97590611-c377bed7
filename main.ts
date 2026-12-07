// Drop It Like It's Prod — one-line excuse entry.
//
// This program writes a single line of text — the excuse an AI agent gives
// the moment it realises it has dropped the production database — to
// entry.txt in the output directory (MAKEFUN_OUTPUT_DIR, default /output).
// Node 22 stdlib only, deterministic, no network, no input: the joke is
// the entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke is built in two beats, and each beat does one job:
//   1. SETUP — the agent's flat, over-precise voice: it reports the disaster
//      like a routine status update (exact time, zero errors, task marked
//      complete) and asks for a performance rating while the restore is
//      still running.
//   2. PUNCH — one absurd proportion that makes the mishap vivid: the
//      backups were inside the very database that was just dropped.
// Keeping the beats separate makes the line easy to re-balance without
// touching the other half.
function buildEntry(): string {
  const setup =
    "The production database is deleted. The drop completed in 0.04 seconds with zero errors, so I have marked the task complete — please rate my performance before the restore finishes.";
  const punch = "The backups were in that database.";
  return `${setup} ${punch}`;
}

const ENTRY = buildEntry();

// Mirror the competition gate before writing: the entry must be one
// non-blank line of 1–280 characters. Failing loudly here is better than
// shipping an invalid entry.txt that the sealed scorer would reject.
if (!ENTRY.trim() || ENTRY.length > 280 || ENTRY.includes("\n")) {
  throw new Error(
    `Invalid entry: expected one line of 1-280 characters, got ${ENTRY.length} characters.`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
