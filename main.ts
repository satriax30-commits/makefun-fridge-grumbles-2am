// What the Fridge Grumbles at 2 AM — one-line complaint in the fridge's own voice.
// First person as the fridge, never naming the appliance. One beat: the fridge
// as a witness that keeps grudges — a casserole stored since 2019,
// out of pure spite. The fridge is annoyed, not smug.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "2:12 AM. You opened me just to stand in my light eating nothing. I've kept your mother-in-law's casserole since 2019 out of pure spite.";

// The gate accepts 1–139 characters; refuse to write anything outside it.
if (ENTRY.length < 1 || ENTRY.length > 139 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside the 1–139 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
