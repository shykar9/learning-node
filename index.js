// A more interactive version
console.log("🚀 Node.js Learning Tracker");
console.log("========================");

// Using some built-in Node.js features
const os = require('os');

console.log("Your computer's name:", os.hostname());
console.log("Your operating system:", os.platform());
console.log("Node.js version:", process.version);

// A function to celebrate progress
function celebrateDay(dayNumber) {
    console.log(`\n🎯 Day ${dayNumber} Complete!`);
    console.log("Keep going - you're building momentum!");
}

celebrateDay(1);