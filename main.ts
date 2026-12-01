import { mkdirSync, writeFileSync } from "node:fs";

const line = "Gemini: this week you will git blame the legacy bug, follow it back, and meet yourself from 2022.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
