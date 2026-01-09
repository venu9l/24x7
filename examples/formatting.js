/**
 * Formatting Examples
 *
 * Demonstrates date formatting with various patterns
 */

import _tx from "../src/index.js";

console.log("=== Formatting Examples ===\n");

const date = _tx("2025-01-15T14:30:45");

// 1. Common date formats
console.log("1. Common Date Formats:");
console.log("ISO format:", date.format("YYYY-MM-DD"));
console.log("US format:", date.format("MM/DD/YYYY"));
console.log("European format:", date.format("DD-MM-YYYY"));
console.log("Date only:", date.format("YYYY-MM-DD"));
console.log();

// 2. Human-readable formats
console.log("2. Human-Readable Formats:");
console.log("Full date:", date.format("MMMM D, YYYY"));
console.log("Short date:", date.format("MMM D, YYYY"));
console.log("With day name:", date.format("dddd, MMMM D, YYYY"));
console.log("Short day name:", date.format("ddd, MMM D"));
console.log();

// 3. Time formats
console.log("3. Time Formats:");
console.log("24-hour:", date.format("HH:mm"));
console.log("24-hour with seconds:", date.format("HH:mm:ss"));
console.log("12-hour:", date.format("hh:mm A"));
console.log("12-hour lowercase:", date.format("hh:mm a"));
console.log();

// 4. Combined date and time
console.log("4. Combined Date and Time:");
console.log("Date and time:", date.format("YYYY-MM-DD HH:mm"));
console.log("Full datetime:", date.format("YYYY-MM-DD HH:mm:ss"));
console.log("Readable datetime:", date.format("MMM D, YYYY [at] hh:mm A"));
console.log();

// 5. File-safe formats
console.log("5. File-Safe Formats:");
console.log("Filename format:", date.format("YYYY-MM-DD_HH-mm-ss"));
console.log("Timestamp format:", date.format("YYYYMMDDHHmmss"));
console.log();

// 6. Year formats
console.log("6. Year Formats:");
console.log("4-digit year:", date.format("YYYY"));
console.log("2-digit year:", date.format("YY"));
console.log();

// 7. Month formats
console.log("7. Month Formats:");
console.log("Full month:", date.format("MMMM"));
console.log("Short month:", date.format("MMM"));
console.log("2-digit month:", date.format("MM"));
console.log("Month number:", date.format("M"));
console.log();

// 8. Day formats
console.log("8. Day Formats:");
console.log("Full day name:", date.format("dddd"));
console.log("Short day name:", date.format("ddd"));
console.log("2-digit day:", date.format("DD"));
console.log("Day number:", date.format("D"));
console.log();

// 9. Real-world examples
console.log("9. Real-World Examples:");

// Email timestamp
const emailDate = _tx("2025-01-15T14:30:00");
console.log("Email timestamp:", emailDate.format("MMM D, YYYY [at] hh:mm A"));

// Log entry
const logDate = _tx();
console.log("Log entry:", logDate.format("YYYY-MM-DD HH:mm:ss"));

// Report header
const reportDate = _tx();
console.log("Report date:", reportDate.format("MMMM D, YYYY"));

// Database format
const dbDate = _tx();
console.log("Database format:", dbDate.format("YYYY-MM-DD HH:mm:ss"));

// Display format
const displayDate = _tx();
console.log("Display format:", displayDate.format("ddd, MMM D, YYYY"));
console.log();

// 10. Formatting different dates
console.log("10. Formatting Different Dates:");
const dates = [_tx("2025-01-01"), _tx("2025-06-15"), _tx("2025-12-25")];

dates.forEach((d) => {
    console.log(`${d.format("YYYY-MM-DD")} -> ${d.format("MMMM D, YYYY")}`);
});
console.log();

// 11. Custom format examples
console.log("11. Custom Format Examples:");
const customDate = _tx("2025-01-15T14:30:45");
console.log("Custom 1:", customDate.format("YYYY/MM/DD HH:mm"));
console.log("Custom 2:", customDate.format("D MMM YYYY"));
console.log("Custom 3:", customDate.format("YYYY-MM-DD[T]HH:mm:ss"));
console.log();

console.log("=== Formatting Examples Complete ===");
