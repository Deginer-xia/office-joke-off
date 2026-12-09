// The One-Sentence Office Joke-Off entry.
//
// Writes exactly one original office-life joke, as a single sentence,
// to /output/entry.txt (or $ENTRY_OUTPUT when set, for local testing).
// Gate: UTF-8 text, 1-199 characters, not only whitespace.
// Zero dependencies; plain Node (node >= 22 runs this .ts directly).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const JOKE =
  "My calendar invited me to a meeting about my calendar, and both of us declined.";

const output = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(output), { recursive: true });
// No trailing newline: the file is exactly the joke.
writeFileSync(output, JOKE, "utf-8");
