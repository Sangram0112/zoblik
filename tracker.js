import { totalCourseHours, hoursPerSession } from "./config.js";

export function trackProgress(sessionsCompleted) {
  const totalStudyTime = sessionsCompleted * hoursPerSession;
  const progressPercent = (totalStudyTime / totalCourseHours) * 100;

  const barLength = 10;
  const filledBlocks = Math.floor((progressPercent / 100) * barLength);
  const emptyBlocks = barLength - filledBlocks;

  const progressBar = "█".repeat(filledBlocks) + "░".repeat(emptyBlocks);

  console.log("📘 Learning Progress Summary");
  console.log("-----------------------------");
  console.log(`Sessions completed : ${sessionsCompleted}`);
  console.log(`Total study time   : ${totalStudyTime.toFixed(2)} hours`);
  console.log(`Progress           : ${progressPercent.toFixed(2)}%`);
  console.log(`Progress bar       : ${progressBar}`);
  console.log();
}

if (process.argv[1].includes("tracker.js")) {
  trackProgress(Number(process.argv[2]));
}