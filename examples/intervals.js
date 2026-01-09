/**
 * Interval Examples
 *
 * Demonstrates first-class interval functionality:
 * - End-exclusive intervals by default
 * - Overlap detection
 * - Intersection and clamping
 * - Splitting and iteration
 * - Duration calculations
 */

import _tx from "../src/index.js";

console.log("=== Interval Examples ===\n");

// 1. Creating intervals
console.log("1. Creating Intervals:");
const interval = _tx("2025-01-01").interval("2025-01-10");
console.log(
    "Interval:",
    interval.start().format("YYYY-MM-DD"),
    "to",
    interval.end().format("YYYY-MM-DD")
);
console.log("End-exclusive by default (end not included)");
console.log();

// 2. Checking if date is in interval
console.log("2. Checking if Date is in Interval:");
const testInterval = _tx("2025-01-01").interval("2025-01-10");
console.log("Interval: 2025-01-01 to 2025-01-10 (end-exclusive)");
console.log("Contains 2025-01-05:", testInterval.contains("2025-01-05")); // true
console.log("Contains 2025-01-01:", testInterval.contains("2025-01-01")); // true (start inclusive)
console.log("Contains 2025-01-10:", testInterval.contains("2025-01-10")); // false (end exclusive)
console.log();

// 3. Checking if interval contains another interval
console.log("3. Interval Contains Another Interval:");
const largeInterval = _tx("2025-01-01").interval("2025-01-31");
const smallInterval = _tx("2025-01-10").interval("2025-01-20");
console.log(
    "Large interval contains small:",
    largeInterval.contains(smallInterval)
); // true
console.log();

// 4. Overlap detection
console.log("4. Overlap Detection:");
const interval1 = _tx("2025-01-01").interval("2025-01-10");
const interval2 = _tx("2025-01-05").interval("2025-01-15");
const interval3 = _tx("2025-01-20").interval("2025-01-25");

console.log("Interval 1: 2025-01-01 to 2025-01-10");
console.log("Interval 2: 2025-01-05 to 2025-01-15");
console.log("Interval 3: 2025-01-20 to 2025-01-25");
console.log("Interval 1 overlaps Interval 2:", interval1.overlaps(interval2)); // true
console.log("Interval 1 overlaps Interval 3:", interval1.overlaps(interval3)); // false
console.log();

// 5. Intersection
console.log("5. Intersection:");
const int1 = _tx("2025-01-01").interval("2025-01-10");
const int2 = _tx("2025-01-05").interval("2025-01-15");
const intersection = int1.intersect(int2);
if (intersection) {
    console.log(
        "Intersection:",
        intersection.start().format("YYYY-MM-DD"),
        "to",
        intersection.end().format("YYYY-MM-DD")
    );
} else {
    console.log("No intersection");
}
console.log();

// 6. Clamping
console.log("6. Clamping:");
const container = _tx("2025-01-01").interval("2025-01-31");
const toClamp = _tx("2024-12-25").interval("2025-02-05");
const clamped = container.clamp(toClamp);
console.log("Container: 2025-01-01 to 2025-01-31");
console.log("To clamp: 2024-12-25 to 2025-02-05");
console.log(
    "Clamped:",
    clamped.start().format("YYYY-MM-DD"),
    "to",
    clamped.end().format("YYYY-MM-DD")
);
console.log();

// 7. Splitting intervals
console.log("7. Splitting Intervals:");
const splitInterval = _tx("2025-01-01T00:00:00").interval(
    "2025-01-01T02:30:00"
);
const splits = splitInterval.splitBy("hour");
console.log(`Split into ${splits.length} hour intervals:`);
splits.forEach((split, i) => {
    console.log(
        `  ${i + 1}. ${split.start().format("HH:mm")} to ${split
            .end()
            .format("HH:mm")}`
    );
});
console.log();

// 8. Iterating over intervals
console.log("8. Iterating Over Intervals:");
const iterateInterval = _tx("2025-01-01").interval("2025-01-05");
console.log("Days in interval:");
for (const day of iterateInterval.iterate("day")) {
    console.log("  -", day.format("YYYY-MM-DD"));
}
console.log();

// 9. Duration calculations
console.log("9. Duration Calculations:");
const durationInterval = _tx("2025-01-01T10:00:00").interval(
    "2025-01-01T14:30:00"
);
console.log("Interval: 10:00 to 14:30");
console.log("Duration in milliseconds:", durationInterval.duration("ms"));
console.log("Duration in seconds:", durationInterval.duration("s"));
console.log("Duration in minutes:", durationInterval.duration("minute"));
console.log("Duration in hours:", durationInterval.duration("hour"));
console.log();

// 10. Merging intervals
console.log("10. Merging Intervals:");
const merge1 = _tx("2025-01-01").interval("2025-01-10");
const merge2 = _tx("2025-01-05").interval("2025-01-15");
const merge3 = _tx("2025-01-20").interval("2025-01-25");
const merged = _tx.merge([merge1, merge2, merge3]);
console.log(
    "Merged interval:",
    merged.start().format("YYYY-MM-DD"),
    "to",
    merged.end().format("YYYY-MM-DD")
);
console.log();

// 11. Static interval method
console.log("11. Static Interval Method:");
const staticInterval = _tx.interval("2025-01-01", "2025-01-10");
console.log(
    "Static interval:",
    staticInterval.start().format("YYYY-MM-DD"),
    "to",
    staticInterval.end().format("YYYY-MM-DD")
);
console.log();

// 12. Inclusive intervals
console.log("12. Inclusive Intervals:");
_tx.config({
    intervals: {
        inclusive: true
    }
});
const inclusiveInterval = _tx("2025-01-01").interval("2025-01-10");
console.log("Inclusive interval: 2025-01-01 to 2025-01-10 (end-inclusive)");
console.log("Contains 2025-01-10:", inclusiveInterval.contains("2025-01-10")); // true
_tx.resetConfig(); // Reset to defaults
console.log();

console.log("=== Interval Examples Complete ===");
