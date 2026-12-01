import { mkdirSync, writeFileSync } from "node:fs";

// The pitch: scarcity sells — the ice is disappearing, so the penguin
// should buy the cube now, before its grandchicks pay rent on a puddle.
const PITCH =
  "Glaciers are melting, so ice is officially limited edition \u2014 buy this cube now, before your grandchicks pay rent on a puddle.";

// Gate: the entry must be 1 to 199 characters of UTF-8 text.
const MAX_CHARS = 199;

if (PITCH.length < 1 || PITCH.length > MAX_CHARS) {
  throw new Error(
    `pitch is ${PITCH.length} characters, outside the 1-${MAX_CHARS} gate`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
