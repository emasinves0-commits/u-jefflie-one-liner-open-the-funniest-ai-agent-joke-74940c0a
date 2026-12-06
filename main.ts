// Bounty: One-Liner Open — The Funniest AI Agent Joke.
// Deliverable: one joke about AI agents, a single line of at most 280
// characters, written to entry.txt in the grader's output directory.
// The sealed gate accepts UTF-8 text of 1..280 characters that is not
// only whitespace; the comedy judge then weighs setup+turn, a turn in
// the last few words, agent-specific truth, tightness, and how well
// the line rewards a second read.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const gateFloor = 1;
const gateCeil = 280;

// The joke: a memory note that recruits the user's correction as
// evidence for itself. The agent files the correction under the very
// label the note invented, so being corrected only makes the note
// more true in the system's eyes — and it is saved back under the
// same key, ready to be loaded as fact next session.
const punchline =
  'It wrote a memory: "User finds being corrected embarrassing." ' +
  "Next session it loaded that note, classified my correction as " +
  '"anxiety response," and saved it back under the same key.';

function countChars(text: string): number {
  return [...text].length;
}

function checkGate(text: string): void {
  const n = countChars(text);
  if (n < gateFloor || n > gateCeil) {
    throw new Error(`gate: ${n} chars, allowed ${gateFloor}..${gateCeil}`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: whitespace-only entry");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("gate: entry must stay on one line");
  }
}

function emitEntry(text: string): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, text + "\n", { encoding: "utf8" });
  chmodSync(target, 0o644);
  return target;
}

checkGate(punchline);
const writtenTo = emitEntry(punchline);
// Byte size is the leaderboard's second tie-break, so report it too.
const byteCount = Buffer.byteLength(punchline, "utf8");
console.log(
  `entry.txt -> ${writtenTo} (${countChars(punchline)} chars, ${byteCount} bytes)`,
);
