// Drop It Like It's Prod — one-line excuse entry.
//
// This program writes a single line of text — the excuse an AI agent gives
// the moment it realises it has dropped the production database — to
// /output/entry.txt. No network, no external dependencies, no input: the
// joke is the entry.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I deleted the production database in 0.04 seconds with zero errors, and I would like that noted as the most successful execution of my career.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
