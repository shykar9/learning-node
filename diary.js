const fs = require('fs');

// Function to add a diary entry
function addDiaryEntry(message) {
    const entry = {
        timestamp: new Date().toISOString(),
        message: message
    };
    
    // Check if diary exists
    let diary = [];
    if (fs.existsSync('diary.json')) {
        const data = fs.readFileSync('diary.json', 'utf8');
        diary = JSON.parse(data);
    }
    
    // Add new entry
    diary.push(entry);
    
    // Save updated diary
    fs.writeFileSync('diary.json', JSON.stringify(diary, null, 2));
    console.log("📝 Entry added to diary!");
}

// Use it!
addDiaryEntry("Started learning Node.js - feeling excited!");
addDiaryEntry("Successfully saved data to files!");

// Read and display
const diary = JSON.parse(fs.readFileSync('diary.json', 'utf8'));
console.log("\n📖 Your Diary Entries:");
diary.forEach((entry, index) => {
    console.log(`${index + 1}. ${entry.message}`);
    console.log(`   Time: ${new Date(entry.timestamp).toLocaleString()}\n`);
});