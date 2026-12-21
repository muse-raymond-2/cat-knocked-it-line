// The cat's official, unrepentant statement on the incident.
const fs = require("node:fs");

const line =
  "I didn't knock your 14-day sourdough starter off the counter; I was evicting the only roommate who'd been bubbling rent-free, smelling like feet, and getting fed better than me.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
