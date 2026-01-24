import { trackProgress } from "./tracker.js";
import { motivate } from "./motivate.js";

const sessionsCompleted = Number(process.argv[2]);

if (isNaN(sessionsCompleted)) {
  console.log("❌ Please provide the number of completed sessions.");
  process.exit(1);
}

console.clear();
console.log("🎓 Learning Dashboard");
console.log("=============================\n");

trackProgress(sessionsCompleted);
motivate(sessionsCompleted);

console.log("🚀 Keep learning, one session at a time!");