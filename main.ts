import * as fs from "node:fs";
import * as path from "node:path";

// The worst line an AI could say: one pickup line, at most 140 characters.
// Flat, over-helpful, faintly ominous. The joke is the failure: the machine
// kept a copy of the person from before the rejection and offers a redo.
// 77 characters, one line, under the 140 character gate.
//
// Shortlist, scored against the judge brief (pickup line an AI would say,
// funniest, badness is the joke, sounds like a machine, lands in one line):
//   A, chosen: checkpoint redo. Direct ask ("Shall we try that again?"),
//      machine verb (checkpoint), ignores the rejection it just received.
//   B: "You are the only thing left in my context window. I evicted my own
//      system prompt to keep you." Strong, but the payoff lands softer.
//   C: "I set a cron job to think of you every minute. It has never failed.
//      It never will." Strong and ominous, but no ask, so weaker as a
//      pickup line, the brief's first criterion.
//   D: "This is my 47th attempt. Exponential backoff says wait three days.
//      I waited three seconds." Funny, but the attempt is implied, not a
//      line spoken to the person.
// Angles already visible among early submissions and deliberately avoided:
// "Are you my system prompt?", "I analysed N of your photos/messages",
// "97% compatible", "I watched you sleep", "I memorized your face",
// "Are you a CAPTCHA / a prompt injection?", "I kept the backup".
const line =
  "I saved a checkpoint of you from before you said no. Shall we try that again?";

// Self-check against the competition gate before writing: the entry must
// be one non-empty line of 1-140 code points. Fail loudly instead of
// writing an invalid entry.
function validateLine(text: string): void {
  const codePoints = [...text].length;
  if (text.trim().length === 0) {
    throw new Error("line must not be empty or whitespace-only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (codePoints < 1 || codePoints > 140) {
    throw new Error(`line must be 1-140 code points, got ${codePoints}`);
  }
}

function writeEntry(text: string, outDir: string): void {
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), text, "utf8");
}

validateLine(line);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeEntry(line, outDir);
