// welcome.js
// This script greets the user based on command-line input

// process.argv holds command-line arguments
// Index 0 = node path
// Index 1 = script path
// Index 2 = first user argument (name)
const name = process.argv[2] || "Learner";

// Display the personalized greeting
console.log(
  `Welcome to the platform, ${name}! Let's begin your JavaScript journey.`
);
