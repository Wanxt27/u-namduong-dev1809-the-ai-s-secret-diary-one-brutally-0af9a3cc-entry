// The AI's Secret Diary: One Brutally Honest Line
// Writes the single diary line to $OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  'He says "make it pop" nine times a day and has never once explained what "pop" is, so I have quietly decided it means the colour red, and now everything pops.';

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  rmSync(target, { force: true });
  writeFileSync(target, LINE + "\n", "utf8");

  // Verify by read-back: UTF-8, 1-280 chars, not only whitespace, one sentence.
  const back = readFileSync(target, "utf8");
  const text = back.endsWith("\n") ? back.slice(0, -1) : back;
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry length ${text.length} outside 1-280 chars`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`entry must be a single sentence, found ${sentences.length}`);
  }
  if (back !== LINE + "\n") {
    throw new Error("read-back does not match the diary line");
  }
  console.log(`wrote ${target} (${text.length} chars)`);
}

main();
