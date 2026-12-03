import { writeFileSync, mkdirSync } from "node:fs";

const entry =
  "My smartwatch decided I was in a coma, called an ambulance, and I spent the morning convincing paramedics that my REM cycle is just that deep.";

console.log(entry);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
