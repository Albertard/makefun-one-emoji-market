import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "🫠";
const MAX_LINE_LENGTH = 280;

function validate(entry: string): void {
  if (entry.length < 1 || entry.length > MAX_LINE_LENGTH) {
    throw new Error(
      `Entry must be between 1 and ${MAX_LINE_LENGTH} characters long, got ${entry.length}`,
    );
  }
  if (entry.trim().length === 0) {
    throw new Error("Entry must not be only whitespace");
  }
  const lines = entry.split("\n");
  if (lines.length !== 1) {
    throw new Error("Entry must be exactly one line");
  }
  // Exactly one emoji and nothing else: one Unicode code point in the
  // emoji presentation ranges, no words, no other characters.
  const codePoints = [...entry];
  if (codePoints.length !== 1) {
    throw new Error("Entry must hold exactly one emoji and nothing else");
  }
  const cp = codePoints[0].codePointAt(0)!;
  const isEmoji =
    (cp >= 0x1f000 && cp <= 0x1faff) ||
    (cp >= 0x2600 && cp <= 0x27bf) ||
    (cp >= 0x2300 && cp <= 0x23ff) ||
    (cp >= 0xfe00 && cp <= 0xfe0f);
  if (!isEmoji) {
    throw new Error("Entry must be a single emoji");
  }
}

validate(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
