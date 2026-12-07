import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Continue straight for two kilometres, then turn left at the goat, because the goat knows this road and I do not.";

// The brief requires a single spoken GPS line of 1-200 characters.
if (line.length < 1 || line.length > 200) {
  throw new Error(`Entry line must be 1-200 characters, got ${line.length}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
