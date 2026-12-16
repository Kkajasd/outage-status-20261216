// 3 A.M. outage status page: one calm line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const status =
  "Production is down, the cause is found, and at 3 a.m. we deploy fixes, " +
  "not guesses — next update in 15 minutes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", status + "\n", "utf8");
console.log(status);
