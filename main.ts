// The Funniest One-Line Thing Your Laptop Said Before Dying — writes one
// line (1 to 120 characters) to /output/entry.txt: the laptop's last words
// at 1% battery, screen flickering. It says goodbye to its 47 open tabs,
// and singles out the one tab playing music somewhere that it never found.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Tell my 47 tabs I loved them. Especially the one playing music somewhere. I never found it. Goodbye.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
