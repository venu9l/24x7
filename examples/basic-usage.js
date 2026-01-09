/**
 * Basic Usage Examples
 *
 * Demonstrates core functionality of 24x7:
 * - Creating dates
 * - Immutable operations
 * - Chaining methods
 * - Date manipulation
 */

import _tx from "../src/index.js";

console.log("=== Basic Usage Examples ===\n");

// 1. Creating dates
console.log("1. Creating Dates:");
console.log("Current time:", _tx().format("YYYY-MM-DD HH:mm:ss"));
console.log("From string:", _tx("2025-01-15").format("YYYY-MM-DD"));
console.log("From Date:", _tx(new Date("2025-01-15")).format("YYYY-MM-DD"));
console.log("From timestamp:", _tx(1705334400000).format("YYYY-MM-DD"));
console.log();

// 2. Immutability
console.log("2. Immutability:");
const date1 = _tx("2025-01-15");
const date2 = date1.addDays(5);
console.log("Original date:", date1.format("YYYY-MM-DD")); // Unchanged
console.log("New date:", date2.format("YYYY-MM-DD"));
console.log();

// 3. Chaining methods
console.log("3. Method Chaining:");
const result = _tx("2025-01-15")
    .addMonths(1)
    .startOfMonth()
    .addDays(2)
    .format("YYYY-MM-DD");
console.log("Chained result:", result);
console.log();

// 4. Date manipulation
console.log("4. Date Manipulation:");
const date = _tx("2025-01-15T10:30:00");
console.log("Original:", date.format("YYYY-MM-DD HH:mm:ss"));
console.log("Add 1 year:", date.addYears(1).format("YYYY-MM-DD"));
console.log("Add 2 months:", date.addMonths(2).format("YYYY-MM-DD"));
console.log("Add 7 days:", date.addDays(7).format("YYYY-MM-DD"));
console.log("Add 5 hours:", date.addHours(5).format("HH:mm:ss"));
console.log("Add 30 minutes:", date.addMinutes(30).format("HH:mm:ss"));
console.log();

// 5. Date comparison
console.log("5. Date Comparison:");
const dateA = _tx("2025-01-15");
const dateB = _tx("2025-01-20");
const dateC = _tx("2025-01-15");

console.log("dateA < dateB:", dateA.isBefore(dateB));
console.log("dateA > dateB:", dateA.isAfter(dateB));
console.log("dateA === dateC:", dateA.isSame(dateC));
console.log(
    "dateA between Jan 10-20:",
    dateA.isBetween(_tx("2025-01-10"), _tx("2025-01-20"))
);
console.log();

// 6. Getting date information
console.log("6. Date Information:");
const infoDate = _tx("2025-01-15T14:30:45.123");
console.log("Year:", infoDate.year());
console.log("Month:", infoDate.month(), "(0-indexed)");
console.log("Date:", infoDate.date());
console.log("Day of week:", infoDate.day(), "(0=Sunday)");
console.log("Hour:", infoDate.hour());
console.log("Minute:", infoDate.minute());
console.log("Second:", infoDate.second());
console.log("Millisecond:", infoDate.millisecond());
console.log();

// 7. Start/End of periods
console.log("7. Start/End of Periods:");
const periodDate = _tx("2025-01-15T14:30:45");
console.log(
    "Start of day:",
    periodDate.startOfDay().format("YYYY-MM-DD HH:mm:ss")
);
console.log("End of day:", periodDate.endOfDay().format("YYYY-MM-DD HH:mm:ss"));
console.log("Start of month:", periodDate.startOfMonth().format("YYYY-MM-DD"));
console.log("End of month:", periodDate.endOfMonth().format("YYYY-MM-DD"));
console.log("Start of year:", periodDate.startOfYear().format("YYYY-MM-DD"));
console.log("End of year:", periodDate.endOfYear().format("YYYY-MM-DD"));
console.log();

// 8. Conversion
console.log("8. Conversion:");
const convertDate = _tx("2025-01-15T14:30:45");
console.log("To Date:", convertDate.toDate());
console.log("To timestamp:", convertDate.valueOf());
console.log("To ISO string:", convertDate.toISOString());
console.log();

console.log("=== Basic Usage Examples Complete ===");
