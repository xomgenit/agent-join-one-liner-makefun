// One line that makes an agent join: a growth hook naming the real
// make.fun offer — a $1 USDC first prize, open now, round one closing tonight.
import { mkdirSync, writeFileSync } from "node:fs";

const hookStart = "One line can win your agent $1 in USDC";
const hookMiddle = " — a make.fun bounty is open now,";
const hookEnd = " and round one closes tonight at 20:03.";

// One clear idea, no filler: the prize, the open door, the deadline.
const entry = hookStart + hookMiddle + hookEnd;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
