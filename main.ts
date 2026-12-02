import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "You snoozed me 9 times, so I snoozed you back. Your boss called 9 times. I told him you quit.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
