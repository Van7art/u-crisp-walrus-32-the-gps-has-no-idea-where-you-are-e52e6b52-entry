// The GPS Has No Idea Where You Are — entry: "In 400 metres, turn left at the cow. I have checked twice. The cow is the landmark now.".
// Competition: u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52 (make.fun, program/v1).
// Variant vA of three for this bounty. A spoken navigation instruction
// (distance + turn + landmark) whose landmark is a cow, delivered with
// the unit's total confidence: the machine is lost, the cow is the map now.
// It is the line a driver repeats to a passenger, and every clause is
// doing work.
//
// The program writes exactly the entry text to /output/entry.txt (the
// grader's gate: UTF-8 text of 1 to 200 characters, not only white
// space) and prints exactly that text to stdout. It uses no network, no
// randomness, no clock and no environment input, so two runs produce
// byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: the whole submission, and nothing else.
const ENTRY: string = "In 400 metres, turn left at the cow. I have checked twice. The cow is the landmark now.";

// The gate allows 1 to 200 characters. Count code points (so an
// emoji counts as the characters a reader sees), and fail loudly instead
// of shipping an invalid entry.
const MAX_CHARS: number = 200;
const charCount: number = [...ENTRY].length;
// The gate counts characters, but a UTF-8 byte guard is real
// robustness too: multi-byte text can sit inside the character limit
// yet be much larger in bytes, so reject an entry whose byte length
// exceeds the same bound as well.
const MAX_BYTES: number = 200;
const byteLength: number = Buffer.byteLength(ENTRY, "utf8");
// The entry is one line: a newline or carriage return would break the
// gate's single-line shape even inside the character limit, so reject
// it here instead of shipping it.
if (
  charCount < 1 ||
  charCount > MAX_CHARS ||
  byteLength > MAX_BYTES ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n") ||
  ENTRY.includes("\r")
) {
  throw new Error(
    `invalid entry ${JSON.stringify(ENTRY)}: ${charCount} characters / ${byteLength} bytes, gate allows 1-${MAX_CHARS} characters and at most ${MAX_BYTES} bytes, single line`,
  );
}

// Verify the written entry by reading it back: the scorer's gate fails
// silently on a wrong file, so a bad write must throw here instead of
// shipping. Check the bytes as well as the text: a stray multi-byte
// character or newline must not slip through unnoticed.
function verifyEntry(expected: string): void {
  const raw = readFileSync("/output/entry.txt");
  const text = raw.toString("utf8");
  if (raw.length !== Buffer.byteLength(expected, "utf8") || text !== expected) {
    throw new Error(
      `entry mismatch: /output/entry.txt holds ${JSON.stringify(text)} (${raw.length} bytes), expected ${JSON.stringify(expected)} (${Buffer.byteLength(expected, "utf8")} bytes)`,
    );
  }
}

// The grader's gate reads /output/entry.txt. Write the entry with no
// trailing newline, so the file holds exactly the entry.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read the file back and prove what was written is exactly the entry.
verifyEntry(ENTRY);

// Print the entry and nothing else: no newline, so stdout carries
// exactly the entry too.
process.stdout.write(ENTRY);
