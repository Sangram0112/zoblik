import { totalCourseHours, hoursPerSession } from "./config.js";

export function motivate(sessionsCompleted) {
  const totalStudyTime = sessionsCompleted * hoursPerSession;
  const progressPercent = (totalStudyTime / totalCourseHours) * 100;

  let message = "";

  if (progressPercent < 25) {
    message = "Keep going! Every session counts.";
  } else if (progressPercent < 50) {
    message = "Great progress! You're building momentum.";
  } else if (progressPercent < 75) {
    message = "Halfway there! Stay consistent.";
  } else {
    message = "Amazing work! You're almost done!";
  }

  console.log("💡 Motivation");
  console.log("-----------------------------");
  console.log(message);
  console.log();
}

if (process.argv[1].includes("motivate.js")) {
  motivate(Number(process.argv[2]));
}