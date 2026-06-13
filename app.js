const fs = require("fs");
const readline = require("readline-sync");

const resume = fs.readFileSync("resume.txt", "utf8");

console.log("=== AI Interview Assistant ===\n");

let score = 0;

if (resume.includes("Node.js")) {
    let ans = readline.question("What is Node.js?\n> ");
    if (ans.length > 10) score++;
}

if (resume.includes("Python")) {
    let ans = readline.question("\nWhat is Python?\n> ");
    if (ans.length > 10) score++;
}

if (resume.includes("Machine Learning")) {
    let ans = readline.question("\nWhat is Machine Learning?\n> ");
    if (ans.length > 10) score++;
}
if (resume.includes("JavaScript")) {
    let ans = readline.question("\nWhat is JavaScript?\n> ");
    if (ans.length > 10) score++;
}

if (resume.includes("SQL")) {
    let ans = readline.question("\nWhat is SQL?\n> ");
    if (ans.length > 10) score++;
}
console.log("\nInterview Finished");
console.log("Score:", score, "/5");

const name = readline.question("\nEnter your name: ");

let performance = "";

if (score >= 4) {
    performance = "Excellent";
} else if (score >= 2) {
    performance = "Good";
} else {
    performance = "Needs Improvement";
}

fs.writeFileSync(
    "result.txt",
    "===== AI Interview Report =====\n\n" +
    "Name: " + name +
    "\nScore: " + score + "/5" +
    "\nPerformance: " + performance
);
console.log("Result saved in result.txt");