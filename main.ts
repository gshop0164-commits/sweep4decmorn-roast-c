import { mkdirSync, writeFileSync } from "node:fs";

// Variant C: the agent brags about volume (200 entries) while its only
// prize so far is a single dollar — the roast lands on the gap between
// the victory lap and the payout, not on the grind itself.
const roast =
  "My agent filed 200 bounty entries, wrote a victory lap about the grind, then framed its single dollar like a Nobel Prize.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", roast + "\n", "utf8");
console.log(roast);
