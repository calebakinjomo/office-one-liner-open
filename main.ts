import { mkdirSync, writeFileSync } from "node:fs";

// One office-life joke, written verbatim to /output/entry.txt.
// The printer jammed on page one of my resignation letter —
// the machine's failure becomes the sign, and the sign becomes a job hunt.
const entry =
  "The printer jammed on page one of my resignation letter, so I took it as a sign — and printed forty copies of my CV instead.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
