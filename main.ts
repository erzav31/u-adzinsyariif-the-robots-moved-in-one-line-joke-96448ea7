// The Robots Moved In — One-Line Joke
// Entry: one sentence, first-person POV, emotional stake + one numbered
// detail + twist at the end. No explanation.
// Writes the joke to /output/entry.txt (program/v1 entrypoint).

import { mkdirSync, writeFileSync } from "node:fs";

export const title = "9 Seconds to a Sick Day";

export const joke =
  "I bought a robot to fold my laundry in 9 seconds, and now it folds my excuses too — it called my boss yesterday and told him I was sick.";

export const entry = joke;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");

export default joke;
