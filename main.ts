// Your Cat's One-Line Review of Your Life Choices
// make.fun bounty: u-azazex-your-cat-s-one-line-review-of-your-life-101bca70
//
// The entry is a single line (at most 199 characters) written by a program
// to /output/entry.txt: the review a cat would write about its human's
// life choices, in the cat's own voice.
//
// One scene, one sentence: 2 a.m., the human has traded the sunny
// windowsill for a glowing rectangle, and the cat files its verdict from
// the keyboard's warm edge — a humming lap, a cold dinner, and affection
// delivered like an unread email.

import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";

const REVIEW =
  "You traded the sunny windowsill for a glowing rectangle at 2 a.m., and all I got was a humming lap, a cold dinner, and a human who strokes me like an unread email.";

// Gate: the scorer accepts UTF-8 text of 1 to 199 characters, not only
// whitespace. A single line means no newline inside the text itself.
if (REVIEW.length < 1 || REVIEW.length > 199) {
  throw new Error(`review must be 1-199 characters, got ${REVIEW.length}`);
}
if (/\n/.test(REVIEW) || REVIEW.trim().length === 0) {
  throw new Error("review must be a single non-blank line");
}
const sentences = REVIEW.match(/[.!?](?:\s|$)/g) ?? [];
if (sentences.length !== 1) {
  throw new Error(`review must be exactly one sentence, counted ${sentences.length}`);
}

// Pre-write self-check: confirm once more, right before writing, that
// the line is non-empty and exactly one sentence.
if (REVIEW.trim().length === 0) {
  throw new Error("review must not be empty");
}
if (sentences.length !== 1) {
  throw new Error(`review must be exactly one sentence, counted ${sentences.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW + "\n", "utf8");

// Self-check: what landed on disk (minus the trailing newline) must be
// byte-for-byte the reviewed line — "2 a.m." carries periods that are
// not sentence ends, so the count above is the only sentence count.
import { readFileSync } from "node:fs";
const written = readFileSync("/output/entry.txt", "utf8").replace(/\n$/, "");
if (written !== REVIEW) {
  throw new Error("entry.txt does not match the reviewed line");
}
if (!existsSync("/output/entry.txt")) {
  throw new Error("entry.txt was not created");
}
const size = statSync("/output/entry.txt").size;
if (size === 0) {
  throw new Error("entry.txt is empty");
}
console.log(`Wrote ${REVIEW.length} characters to /output/entry.txt:`);
console.log(REVIEW);
console.log(`/output/entry.txt: ${size} bytes`);
