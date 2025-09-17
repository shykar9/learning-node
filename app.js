// Day 2: Working with files
const fs = require('fs');

console.log("📝 Learning to save data with Node.js!");

// Let's create a learning log
const learningEntry = {
    day: 1,
    date: new Date().toLocaleString(),
    lesson: "Created my first Node.js project",
    nextGoal: "Learn to work with files",
    motivation: "💪 Feeling great!"
};

// Convert our data to JSON string
const dataToSave = JSON.stringify(learningEntry, null, 2);

// Save it to a file
fs.writeFileSync('learning-log.json', dataToSave);
console.log("✅ Saved your progress to learning-log.json!");

// Read it back
const savedData = fs.readFileSync('learning-log.json', 'utf8');
const parsedData = JSON.parse(savedData);

console.log("\n📖 Your Learning Log:");
console.log(`Day ${parsedData.day}: ${parsedData.lesson}`);
console.log(`Logged at: ${parsedData.date}`);