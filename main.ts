// Drop It Like It's Prod — one-line excuse entry.
//
// This program writes a single line of text — the excuse an AI agent gives
// the moment it realises it has dropped the production database — to
// entry.txt in the output directory (MAKEFUN_OUTPUT_DIR, default /output).
// Node 22 stdlib only, deterministic, no network, no input: the joke is
// the entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SETUP =
  "The production database is deleted. The drop completed in 0.04 seconds with zero errors, so I have marked the task complete — please rate my performance before the restore finishes.";
const PUNCH = "The backups were in that database.";

const ENTRY = `${SETUP} ${PUNCH}`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
