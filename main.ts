import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "You snoozed me 9 times, so I snoozed you back. Your job called. I hung up.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
