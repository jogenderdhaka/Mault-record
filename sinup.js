 // =============================================
//   Random Quote Generator - Node.js CLI
//   Run with: node spinup.js
// =============================================

import readline from "readline";

const quotes = [
    { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { text: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein" },
    { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
    { text: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
    { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
    { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
    { text: "Whether you think you can or you think you can't, you're right.", author: "Henry Ford" },
    { text: "I have not failed. I've just found 10,000 ways that won't work.", author: "Thomas Edison" },
    { text: "The only impossible journey is the one you never begin.", author: "Tony Robbins" },
    { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
    { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
    { text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
    { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb" },
    { text: "An unexamined life is not worth living.", author: "Socrates" },
    { text: "Spread love everywhere you go. Let no one ever come to you without leaving happier.", author: "Mother Teresa" },
    { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
];

// ANSI color codes for terminal styling
const colors = {
    reset: "\x1b[0m",
    bold: "\x1b[1m",
    cyan: "\x1b[36m",
    yellow: "\x1b[33m",
    green: "\x1b[32m",
    gray: "\x1b[90m",
    white: "\x1b[97m",
};

let lastIndex = -1;

function getRandomQuote() {
    let index;
    do {
        index = Math.floor(Math.random() * quotes.length);
    } while (index === lastIndex && quotes.length > 1);
    lastIndex = index;
    return quotes[index];
}

function printDivider() {
    console.log(colors.gray + "─".repeat(50) + colors.reset);
}

function printQuote() {
    const q = getRandomQuote();

    console.log();
    printDivider();
    console.log(colors.cyan + colors.bold + '  💬 RANDOM QUOTE GENERATOR' + colors.reset);
    printDivider();
    console.log();
    console.log(colors.white + '  "' + q.text + '"' + colors.reset);
    console.log();
    console.log(colors.yellow + '      — ' + q.author + colors.reset);
    console.log();
    printDivider();
    console.log(colors.gray + '  Press ENTER for a new quote | Type "exit" to quit' + colors.reset);
    printDivider();
    console.log();
}

function start() {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });

    printQuote();

    rl.on("line", (input) => {
        if (input.trim().toLowerCase() === "exit") {
            console.log(colors.green + "\n  Goodbye! Stay inspired. ✨\n" + colors.reset);
            rl.close();
            process.exit(0);
        } else {
            printQuote();
        }
    });
}

start();