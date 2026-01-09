/**
 * Format Parsing Examples
 *
 * Demonstrates parsing dates with custom formats
 */

import _tx from "../src/index.js";

console.log("=== Format Parsing Examples ===\n");

// 1. Default ISO format (no format specified)
console.log("1. Default ISO Format:");
console.log("ISO date:", _tx("2025-01-15").format("YYYY-MM-DD"));
console.log(
    "ISO datetime:",
    _tx("2025-01-15T09:00:45.000Z").format("YYYY-MM-DD HH:mm:ss")
);
console.log(
    "ISO datetime (no Z):",
    _tx("2025-01-15T09:00:45").format("YYYY-MM-DD HH:mm:ss")
);
console.log();

// 2. Custom format: DD/MM/YYYY HH_mm a
console.log("2. Custom Format: DD/MM/YYYY HH_mm a");
const date1 = _tx("23/01/2025 05_30 pm", "DD/MM/YYYY HH_mm a");
console.log("Input: 23/01/2025 05_30 pm");
console.log("Parsed:", date1.format("YYYY-MM-DD HH:mm:ss"));
console.log("Formatted:", date1.format("MMMM D, YYYY [at] hh:mm A"));
console.log();

// 3. Various custom formats
console.log("3. Various Custom Formats:");

// DD/MM/YYYY
const date2 = _tx("15/01/2025", "DD/MM/YYYY");
console.log("DD/MM/YYYY:", date2.format("YYYY-MM-DD"));

// MM/DD/YYYY
const date3 = _tx("01/15/2025", "MM/DD/YYYY");
console.log("MM/DD/YYYY:", date3.format("YYYY-MM-DD"));

// DD-MM-YYYY HH:mm
const date4 = _tx("15-01-2025 14:30", "DD-MM-YYYY HH:mm");
console.log("DD-MM-YYYY HH:mm:", date4.format("YYYY-MM-DD HH:mm"));

// YYYY.MM.DD
const date5 = _tx("2025.01.15", "YYYY.MM.DD");
console.log("YYYY.MM.DD:", date5.format("YYYY-MM-DD"));
console.log();

// 4. 12-hour format with AM/PM
console.log("4. 12-Hour Format:");
const date6 = _tx("01/15/2025 02:30 PM", "MM/DD/YYYY hh:mm A");
console.log("Input: 01/15/2025 02:30 PM");
console.log("Parsed:", date6.format("YYYY-MM-DD HH:mm:ss"));

const date7 = _tx("01/15/2025 02:30 am", "MM/DD/YYYY hh:mm a");
console.log("Input: 01/15/2025 02:30 am");
console.log("Parsed:", date7.format("YYYY-MM-DD HH:mm:ss"));
console.log();

// 5. Edge cases
console.log("5. Edge Cases:");
const date8 = _tx("1/5/2025", "M/D/YYYY");
console.log("Single digit: 1/5/2025 ->", date8.format("YYYY-MM-DD"));

const date9 = _tx("2025-1-5 9:5:30", "YYYY-M-D H:m:s");
console.log(
    "Single digit time: 2025-1-5 9:5:30 ->",
    date9.format("YYYY-MM-DD HH:mm:ss")
);
console.log();

// 6. Real-world examples
console.log("6. Real-World Examples:");

// User input format
const userInput = "23/01/2025 05_30 pm";
const parsedDate = _tx(userInput, "DD/MM/YYYY HH_mm a");
console.log(`User input: "${userInput}"`);
console.log(`Parsed and stored: ${parsedDate.format("YYYY-MM-DD HH:mm:ss")}`);
console.log(
    `Display format: ${parsedDate.format("MMMM D, YYYY [at] hh:mm A")}`
);
console.log();

console.log("=== Format Parsing Examples Complete ===");
