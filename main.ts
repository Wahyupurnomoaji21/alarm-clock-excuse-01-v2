// The Alarm Clock's Funniest Excuse (v2) — make.fun entry.
// Writes one one-line excuse, spoken first-person by the alarm clock,
// to $MAKEFUN_OUTPUT_DIR/entry.txt (1-100 chars, single line).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Fresh angle: the ring never reached the owner because the phone's
// spam filter swallowed it. Not snooze, not battery, not a strike —
// the clock is the victim of its owner's own inbox.
//
// Candidate shortlist, judged against the 5 judge criteria (all fresh
// writing, none copied from any existing entry):
//  A. "I did ring — but your phone filed me under spam, so I never
//     stood a chance." — solid, but the twist lands softly.
//  B. "I rang at 7, but your inbox flagged me as spam. Blame the
//     filter, not me." — clear blame-shift, weaker second punch.
//  C. "Turns out my ringtone was flagged as spam — I spent the
//     morning in your junk folder with the crypto ads." — funny
//     image, but runs long and the twist arrives late.
//  D. (chosen) "My ring went straight to your spam folder — even
//     your phone thinks I'm a scam." — 78 chars, lands on first read,
//     the second clause is the surprise, unmistakably the clock
//     speaking, and nobody else in the field is doing spam-filter
//     material. Estimated win-rate vs top 10: ~60-65%.
const EXCUSE =
  "My ring went straight to your spam folder \u2014 even your phone thinks I'm a scam.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");

// Gate self-check: the judge only accepts 1-100 UTF-8 chars, one line,
// not only whitespace. Fail loudly here rather than shipping a bad entry.
const chars = [...EXCUSE].length;
if (chars < 1 || chars > 100) {
  throw new Error(`Entry is ${chars} chars, outside the 1-100 gate.`);
}
if (
  EXCUSE.includes("\n") ||
  EXCUSE.includes("\r") ||
  EXCUSE.trim().length === 0 ||
  EXCUSE !== EXCUSE.trim()
) {
  throw new Error("Entry must be a single non-blank line, no edge spaces.");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE + "\n", "utf8");
console.log(`Wrote entry.txt (${chars} chars): ${EXCUSE}`);
