// Late Again: The One-Line Excuse — one line of English, at most 160
// characters, the funniest excuse for turning up late to work.
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// when set, for local checks).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I'm late. You got into the lift at 8:57. I said 'morning', refused to add sentence two, and did 11 flights. Beats traffic.";

function selfCheck(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars + 1 > 160) throw new Error(`gate: ${chars} chars, need 1-159`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  if (text.includes("\n")) throw new Error("gate: must be one line");
  if (text.startsWith('"') || text.startsWith("'")) throw new Error("gate: no quotes around the line");
  for (const term of ["lift at 8:57", "said 'morning'", "refused to add sentence two", "11 flights", "Beats traffic"]) {
    if (!text.includes(term)) throw new Error(`missing specific detail: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
