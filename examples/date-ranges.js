/**
 * Date Range Examples
 *
 * Demonstrates first-class date range functionality:
 * - Creating ranges
 * - Checking if dates are in range
 * - Iterating over ranges
 * - Overlap detection
 */

import _tx from "../src/index.js";

console.log("=== Date Range Examples ===\n");

// 1. Creating ranges
console.log("1. Creating Ranges:");
const range = _tx("2025-01-01").range("2025-01-10");
console.log(
    "Range:",
    range.start().format("YYYY-MM-DD"),
    "to",
    range.end().format("YYYY-MM-DD")
);
console.log("Days in range:", range.days());
console.log();

// 2. Checking if date is in range
console.log("2. Checking if Date is in Range:");
const testRange = _tx("2025-01-01").range("2025-01-10");
console.log("Range: 2025-01-01 to 2025-01-10");
console.log("Contains 2025-01-05:", testRange.contains("2025-01-05"));
console.log("Contains 2025-01-01:", testRange.contains("2025-01-01")); // Inclusive start
console.log("Contains 2025-01-10:", testRange.contains("2025-01-10")); // Inclusive end
console.log("Contains 2025-01-15:", testRange.contains("2025-01-15"));
console.log();

// 3. Iterating over range
console.log("3. Iterating Over Range:");
const smallRange = _tx("2025-01-01").range("2025-01-05");
console.log("Days in range:");
for (const day of smallRange) {
    console.log("  -", day.format("YYYY-MM-DD"), `(${day.format("dddd")})`);
}
console.log();

// 4. Converting range to array
console.log("4. Converting Range to Array:");
const daysArray = smallRange.toArray();
console.log("Array length:", daysArray.length);
console.log(
    "Formatted dates:",
    daysArray.map((d) => d.format("MMM D")).join(", ")
);
console.log();

// 5. Filtering range days
console.log("5. Filtering Range Days:");
const weekdays = smallRange.toArray().filter((day) => {
    const dayOfWeek = day.day();
    return dayOfWeek !== 0 && dayOfWeek !== 6; // Exclude weekends
});
console.log(
    "Weekdays only:",
    weekdays.map((d) => d.format("ddd, MMM D")).join(", ")
);
console.log();

// 6. Overlap detection
console.log("6. Overlap Detection:");
const range1 = _tx("2025-01-01").range("2025-01-10");
const range2 = _tx("2025-01-05").range("2025-01-15");
const range3 = _tx("2025-01-20").range("2025-01-25");

console.log("Range 1: 2025-01-01 to 2025-01-10");
console.log("Range 2: 2025-01-05 to 2025-01-15");
console.log("Range 3: 2025-01-20 to 2025-01-25");
console.log("Range 1 overlaps Range 2:", range1.overlaps(range2));
console.log("Range 1 overlaps Range 3:", range1.overlaps(range3));
console.log();

// 7. Real-world example: Event date validation
console.log("7. Real-World Example: Event Date Validation");
function isEventActive(eventStart, eventEnd, today = _tx()) {
    const eventRange = _tx(eventStart).range(eventEnd);
    return eventRange.contains(today);
}

const eventStart = "2025-01-01";
const eventEnd = "2025-01-31";
const today = _tx("2025-01-15");
console.log(`Event: ${eventStart} to ${eventEnd}`);
console.log(`Today: ${today.format("YYYY-MM-DD")}`);
console.log("Event is active:", isEventActive(eventStart, eventEnd, today));
console.log();

// 8. Real-world example: Booking conflict detection
console.log("8. Real-World Example: Booking Conflict Detection");
function hasBookingConflict(
    booking1Start,
    booking1End,
    booking2Start,
    booking2End
) {
    const booking1 = _tx(booking1Start).range(booking1End);
    const booking2 = _tx(booking2Start).range(booking2End);
    return booking1.overlaps(booking2);
}

const booking1Start = "2025-01-10";
const booking1End = "2025-01-15";
const booking2Start = "2025-01-12";
const booking2End = "2025-01-18";

console.log(`Booking 1: ${booking1Start} to ${booking1End}`);
console.log(`Booking 2: ${booking2Start} to ${booking2End}`);
console.log(
    "Has conflict:",
    hasBookingConflict(booking1Start, booking1End, booking2Start, booking2End)
);
console.log();

// 9. Static range method
console.log("9. Static Range Method:");
const staticRange = _tx.range("2025-01-01", "2025-01-10");
console.log(
    "Static range:",
    staticRange.start().format("YYYY-MM-DD"),
    "to",
    staticRange.end().format("YYYY-MM-DD")
);
console.log();

console.log("=== Date Range Examples Complete ===");
