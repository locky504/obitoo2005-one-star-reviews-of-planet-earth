// One-Star Reviews of Planet Earth — entry program.
//
// Writes exactly one plain-text line to /output/entry.txt: a 1-star
// review of Planet Earth, kept under 160 characters so it passes the
// gate (UTF-8 text of 1 to 159 characters, not only white space).
//
// Draft history: the first version complained about rent for the
// dry 29% of the planet. On a second read that grievance is really
// about human pricing, not about the planet itself, so it was cut.
//
// The shipped line keeps the review voice ("1 star", a product "in
// development", a "flagship species") but aims the complaint at a
// flaw built into the planet's own design: after 4.5 billion years,
// its flagship species still gets back pain from standing up. The
// complaint is specific and recognisable, the turn lands on the
// last three words, and nothing in the line is wasted.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const REVIEW: string =
  "1 star: 4.5 billion years in development and its flagship species still gets back pain from standing up.";

function checkReview(text: string): void {
  if (text.length < 1 || text.length > 159) {
    throw new Error(`review must be 1-159 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("review must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("review must be a single line");
  }
  for (let i = 0; i < text.length; i++) {
    if (text.charCodeAt(i) > 127) {
      throw new Error(`review must be ASCII, found non-ASCII at index ${i}`);
    }
  }
}

function main(): void {
  checkReview(REVIEW);
  const outputPath: string = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, REVIEW, "utf8");
  console.log(`wrote ${REVIEW.length} characters to ${outputPath}`);
  console.log(REVIEW);
}

main();
