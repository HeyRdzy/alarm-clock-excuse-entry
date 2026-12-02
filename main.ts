import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "You snoozed me 9 times, so I stopped being your alarm and became your lullaby.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
