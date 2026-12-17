// Your Pillow Texts You at Midnight
// One line, in the pillow's voice, written to /output/entry.txt.
// Verified locally: 104 characters, ends with a period, single line.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You flipped my case inside-out and called it laundry, so congratulations: you're sleeping on last month.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

// Best-effort relative copy for local runs; never let a read-only
// working directory stop the real output above.
try {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", line + "\n", "utf8");
} catch {
  // Ignored: /output/entry.txt is the graded output.
}

console.log(line);
