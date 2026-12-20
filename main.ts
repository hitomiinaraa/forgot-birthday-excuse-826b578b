// A belated greeting lands better when the apology arrives before the alibi.
// Domestic details make an absurd confession feel oddly believable.
// The joke needs a culprit, so the narrator's own mind takes the blame.
// A rehearsal implies effort, which softens the failure without excusing it.
// Treating a thought like a delivered message gives the twist its logic.
// Three quick verbs at the end create a rhythm the ear can follow easily.
// Applause is funnier than relief because it rewards a job never finished.
// Clocking out turns forgetfulness into a tiny workplace walkout.
// Keeping the scene in one room prevents the line from wandering off.
// The quoted greeting lets the reader hear the performance that fooled him.
// A single sentence preserves the breathless feel of a sheepish confession.
// Nothing here needs a prop, a pet, or a calendar to carry the punchline.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry, I rehearsed \"happy birthday!\" in the shower so convincingly my brain marked it sent, applauded, and clocked out for the day.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
// Steam fades quickly, but a missed greeting lingers until somebody finally presses send.
