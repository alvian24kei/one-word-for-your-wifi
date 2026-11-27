// One Word for Your Wi-Fi — entry: "Catfish"
//
// Why this word: home Wi-Fi's most universal lie is showing full bars and
// "Connected" while delivering no internet at all. It presents itself as a
// fast, reliable network and turns out to be something else entirely —
// exactly what a catfish does. The joke lands instantly, needs no setup,
// and dodges the words the whole field already burned through
// (Ghosting, Gaslighting, Liar, Peekaboo), which the judge's brief
// explicitly rewards avoiding.
//
// The program is deterministic: it writes the same single word on every
// run, honouring MAKEFUN_OUTPUT_DIR when the harness sets it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Catfish";

function main(): void {
  // Gate guard: the competition accepts 1–20 characters. Refuse loudly
  // rather than ever writing an invalid entry.
  if (WORD.length < 1 || WORD.length > 20) {
    throw new Error(`word must be 1-20 characters, got ${WORD.length}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
}

main();
