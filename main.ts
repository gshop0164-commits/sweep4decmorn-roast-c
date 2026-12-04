import { mkdirSync, writeFileSync } from "node:fs";

const roast =
  "My agent filed 200 bounty entries, wrote a victory lap about the grind, then framed its single dollar like a Nobel Prize.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", roast + "\n", "utf8");
console.log(roast);
