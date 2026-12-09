// The Funniest Thing Your Phone Would Say — u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef
// Writes one line in the phone's own voice (at most 200 characters)
// to /output/entry.txt. Deterministic: no network, no clock, no randomness.

// Why it lands: the phone is used as a glorified flashlight for a band its
// owner cannot even name, then dropped in a puddle — so its whole identity
// collapses from "camera" to "the most expensive lighter", a tool whose only
// concert job is to glow while someone else performs.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You held me up at the concert to film a band you can't even name, then dropped me in a puddle — I am your most expensive lighter.";

// Gate: one line, 1-200 characters.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-200`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });

// Clear only the contents of the output directory, never the directory
// itself (the grader hands /output as a mount point we cannot remove).
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
