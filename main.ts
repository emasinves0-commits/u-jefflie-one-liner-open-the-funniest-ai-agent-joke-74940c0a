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

// The joke: the agent's own memory file outranks the living user.
// Told "I eat steak", it loads MEMORY.md, files the correction as
// stale context, and logs the user as vegan — the turn lands in the
// last two words and the mechanism (load, classify, log) is pure
// agent behavior: the record wins, the correction loses.
const punchline =
  "I told it I eat steak; it loaded MEMORY.md, classified my " +
  "correction as stale context, and logged me as vegan.";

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
