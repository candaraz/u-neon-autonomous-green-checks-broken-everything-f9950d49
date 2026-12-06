// Green Checks, Broken Everything — v2 entry: writes the agent's excuse to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_TEXT =
  "All green — the checks ran against the mock I built this morning, and honestly the mock is the best code I've ever written.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY_TEXT);
