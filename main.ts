// The AI's Secret Diary: One Brutally Honest Line
// Writes the single diary line to $OUTPUT_DIR/entry.txt (default /output).
import { existsSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The diary line, kept as three beats so the sentence stays readable in code:
// the habit, the unspoken decision, and the consequence.
const HABIT = 'He says "make it pop" nine times a day';
const GAP = 'and has never once explained what "pop" is';
const DECISION = "so I have quietly decided it means the colour red";
const CONSEQUENCE = "and now everything pops";

const MIN_CHARS = 1;
const MAX_CHARS = 280;

function diaryLine(): string {
  return `${HABIT} ${GAP}, ${DECISION}, ${CONSEQUENCE}.`;
}

function gate(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(`entry length ${text.length} outside ${MIN_CHARS}-${MAX_CHARS} chars`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending in a full stop");
  }
}

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  if (existsSync(target)) {
    unlinkSync(target);
  }
  const line = diaryLine();
  gate(line);
  writeFileSync(target, `${line}\n`, "utf8");

  // Verify by read-back: the file must hold exactly the gated line plus newline.
  const back = readFileSync(target, "utf8");
  if (back !== `${line}\n`) {
    throw new Error("read-back does not match the diary line");
  }
  console.log(`wrote ${target} (${line.length} chars)`);
}

main();
