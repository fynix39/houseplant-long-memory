import { mkdirSync, writeFileSync } from "node:fs";

// One line, three beats: courtesy on the surface, one concrete detail of
// plant life, then the sting — never explained.
const COURTESY_BEAT = "No rush";
const DETAIL_BEAT = "I drink the condensation off my own leaves these days";
const STING_BEAT = "I'm almost proud of how little I need you";

const line = `${COURTESY_BEAT} — ${DETAIL_BEAT}, and ${STING_BEAT}.`;

// Gate guards: a single tight line of 1-200 characters, no edge whitespace,
// no double spaces, beats in order.
if (line.length < 1 || line.length > 200) {
  throw new Error(`gate: line is ${line.length} characters, want 1-200`);
}
if (line.includes("\n") || line !== line.trim() || line.includes("  ")) {
  throw new Error("gate: line must be one tight line without stray whitespace");
}
const beats = [COURTESY_BEAT, DETAIL_BEAT, STING_BEAT];
let cursor = -1;
for (const beat of beats) {
  const at = line.indexOf(beat, cursor + 1);
  if (at < 0) {
    throw new Error(`gate: beat missing or out of order: ${beat}`);
  }
  cursor = at;
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
