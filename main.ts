// Rename the Planet — make.fun entry.
// Writes one line (under 200 characters) that gives a planet of our solar
// system a funny new name and says why, in the same breath, to entry.txt.
// The line was picked by head-to-head judging of 10 self-written candidates
// with a free ammo model (Groq gpt-oss-120b) against the judge's own
// criteria: funniness, whether the why earns the name, freshness, tightness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Rename Earth 'The Overachiever' — the only planet with life, and it spends it arguing in comment sections.";

// Gate: the sealed scorer requires UTF-8 text of 1 to 200 characters,
// a single line, and not only whitespace. Validate the exact string that
// will be written, and write it byte-for-byte with no trailing newline,
// so the file holds exactly the judged line and nothing else.
const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`line is ${chars} characters, must be 1-200`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be blank");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
