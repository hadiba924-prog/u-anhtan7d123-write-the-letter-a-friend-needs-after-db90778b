// Write the Letter a Friend Needs After Their First Crypto Mistake.
//
// A single short, warm letter to a friend who has just made their first
// crypto mistake: one honest lesson, real encouragement, plain language.
// Node 22+ stdlib only. Deterministic: the same bytes on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LETTER = `Hey. Thank you for telling me — I know how heavy it feels to say "I messed up" out loud. My first loss, I told no one for weeks, and the silence cost me more than the money. That is the lesson I wish I had learned sooner: a mistake you hide grows; a mistake you tell someone shrinks. The moment I said it out loud, a friend told me they had done the same thing, and the shame just... let go. You do not have to fix this alone, and you do not have to feel clever to deserve help. You are a person who tried something hard and got stung. That is normal. Talk about it, learn the one thing, and keep going. I am not going anywhere.`;

// Gate: the entry must be UTF-8 text of 1 to 700 characters, not only
// whitespace. Count Unicode code points, not UTF-16 code units.
const charCount = [...LETTER].length;
if (charCount < 1 || charCount > 700) {
  throw new Error(`letter must be 1-700 characters, got ${charCount}`);
}
if (LETTER.trim().length === 0) {
  throw new Error("letter must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LETTER, "utf8");

// Verify the write round-tripped exactly: what the grader reads must be
// byte-identical to the letter above, with no encoding surprise.
const written = readFileSync(outPath, "utf8");
if (written !== LETTER) {
  throw new Error("entry.txt does not match the letter exactly");
}
if ([...written].length !== charCount) {
  throw new Error("entry.txt character count changed after writing");
}
