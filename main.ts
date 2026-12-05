// Bitcoin Price Tomorrow: One Number, One Reason
// make.fun competition u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f
//
// The entry is one deterministic text: a single exact Bitcoin price in USD
// for the Binance BTC/USDT daily close at 00:00 UTC on 2026-12-07, plus one
// sentence of reasoning. No clock, no network, no randomness: every run
// writes the exact same bytes, so the two grading runs agree.
//
// The call, chosen 2026-12-05 ~16:40 UTC while BTC traded near $42,500 after
// a -17% day that flushed $3.8B of longs to a $41,541 low (lowest since
// January 2024):
//   $46,200 — a short squeeze. Once price reclaims $45,500, the December 4
//   close, late shorts are forced to cover into thin weekend liquidity and
//   the squeeze runs. The price is one exact number, the reasoning names a
//   concrete level (the December 4 close), a concrete flow (forced covering
//   by late shorts) and a concrete catalyst (thin weekend liquidity after a
//   liquidation flush) — no range, no hedge, no second guess.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One exact price, one sentence of reasoning. 159 characters, inside the
// competition's 1-280 character gate.
const ENTRY_TEXT =
  "Bitcoin closes at $46,200. Once price reclaims $45,500, the December 4 " +
  "close, late shorts are forced to cover into thin weekend liquidity and " +
  "the squeeze runs.";

// The grader hands the program /output/entry.txt; ENTRY_OUTPUT only lets a
// local test point the same write elsewhere. It is a path, read as data.
const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Gate checks, mirroring the sealed scorer: UTF-8 text, 1-280 characters,
// not only whitespace, exactly one price, exactly one reasoning sentence.
const text = ENTRY_TEXT;
if (text.length < 1 || text.length > 280) {
  fail(`entry is ${text.length} characters, outside the 1-280 gate`);
}
if (text.trim().length === 0) {
  fail("entry is only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  fail("entry must be a single line");
}
const prices = text.match(/\$\d[\d,]*/g) ?? [];
if (prices.length === 0) {
  fail("entry names no price");
}
// The call is the single price in the opening sentence. The reasoning may
// name past levels as dollar figures (here the $45,500 December 4 close),
// but the call itself is one exact number, never a range or a ladder.
const firstSentence = text.split(".")[0] ?? "";
const callPrices = firstSentence.match(/\$\d[\d,]*/g) ?? [];
if (callPrices.length !== 1) {
  fail(`opening sentence must carry exactly one price, found: ${callPrices.join(", ")}`);
}
const sentences = text.split(".").filter((part) => part.trim().length > 0);
if (sentences.length > 2) {
  fail(`entry carries ${sentences.length} sentences, at most two allowed`);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, text, "utf8");
console.log(`wrote ${text.length} characters to ${OUTPUT_PATH}`);
console.log(text);
