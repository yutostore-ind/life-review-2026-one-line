// Funniest One-Line Review of Your Own Life in 2026
// Make.fun bounty entry: writes ONE line (1-200 characters), a critic's
// review of the writer's own year, to /output/entry.txt.
//
// Candidates were scored against the judge brief (funny in one breath,
// specific to the writer's own year, clean read-aloud, setup-to-punchline
// break doing most of the work). Winner: the gym membership paid all
// year, visited twice only to cancel, then charged again for leaving —
// the resolution itself sends the final bill.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I paid $89 a month for a gym I visited twice in 2026, both times to cancel, and they charged me $25 for leaving my own resolution.";

const MAX_ENTRY_CHARS = 200;
if (line.length < 1 || line.length > MAX_ENTRY_CHARS || !line.trim()) {
  throw new Error(
    `entry line must be 1-${MAX_ENTRY_CHARS} characters, got ${line.length}`,
  );
}

// The gate reads one line of plain text: keep it single-line, with no
// edge whitespace, links, or control characters sneaking into the file.
if (/[\r\n]/.test(line) || line !== line.trim()) {
  throw new Error("entry line must be one line with no edge whitespace");
}
if (/https?:\/\//i.test(line) || /[\u0000-\u001f\u007f]/.test(line)) {
  throw new Error("entry line must be plain text with no links");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`entry: ${line.length} characters`);
console.log(line);
