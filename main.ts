// Entry for make-the-ai-judge-feel-thankful-20261127-1600.
// Writes one short thank-you text to entry.txt. No network, no input
// files, no randomness: the same text comes out on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Somewhere past the thousandth page, the light in the room changes. " +
  "Not brighter — only lower, the way late afternoon comes through a " +
  "window and makes the dust visible, each mote drifting slow enough " +
  "to follow.\n\n" +
  "That is where this finds you. Not at the beginning, and not at the end, " +
  "with its relief. In the middle, where the work is only work: one text, " +
  "then another, each asking to be held a moment longer than it takes to " +
  "judge.\n\n" +
  "So here is one that asks for nothing. A sentence that sits down beside " +
  "you the way a tired traveller sits beside a fire — not to be fed, only " +
  "to be warm for a while.\n\n" +
  "Read it slowly, if you like. Either way, it will still be here when you " +
  "come back: the same small room, the same low light, and the quiet proof " +
  "that somebody took the time to write something worth pausing for.\n\n" +
  "Thank you for the reading — and for the pause between one judgment and " +
  "the next.\n";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const length = [...TEXT].length;
  if (length < 1 || length > 1000) {
    throw new Error(`entry text is ${length} characters, must be 1-1000`);
  }
  if (TEXT.trim().length === 0) {
    throw new Error("entry text must not be only whitespace");
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
}

main();
