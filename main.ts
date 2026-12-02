// The Houseplant's Complaint, One Line
// make.fun bounty u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb
//
// The program writes one text message — the single line a thirsty
// houseplant sends its owner after a week without water — to
// /output/entry.txt (UTF-8, one line, at most 20 words, 1-140 chars).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry line, written in the plant's own voice: a deadpan accusation
// that contrasts the owner's daily rituals (charging the phone, watering
// the coffee) with a week of neglect, then ends on the strongest word.
const ENTRY =
  "You charged your phone, watered your coffee, and left my leaves " +
  "drinking sunlight from dry soil for a week. Divorce.";

// The grader runs this in a sandbox where /output is mounted; allow an
// override only so the same file can be exercised locally.
const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

// Guard the kit's contract before writing: the gate refuses any entry
// outside 1-140 characters, over 20 words, or spanning more than one
// line, so fail loudly here instead of shipping an invalid entry.
const words = ENTRY.trim().split(/\s+/);
if (
  ENTRY.length < 1 ||
  ENTRY.length > 140 ||
  words.length > 20 ||
  ENTRY.includes("\n")
) {
  throw new Error(
    `entry violates the contract: ${ENTRY.length} chars, ` +
      `${words.length} words, multiline=${ENTRY.includes("\n")}`,
  );
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
