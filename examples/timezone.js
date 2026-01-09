/**
 * Timezone Examples
 *
 * Demonstrates timezone functionality:
 * - Default UTC timezone
 * - Converting between timezones
 * - Getting timezone information
 */

import _tx from "../src/index.js";

console.log("=== Timezone Examples ===\n");

// 1. Default timezone is UTC
console.log("1. Default Timezone (UTC):");
_tx.config({
    time: {
        timezone: "UTC"
    }
});
// Parse as UTC explicitly (use Z suffix or parse as UTC)
const utcDate = _tx("2025-01-15T10:00:00Z");
console.log("Date in UTC:", utcDate.format("YYYY-MM-DD HH:mm:ss"));
console.log("UTC hour:", utcDate.hour()); // Should be 10
console.log("Timezone:", utcDate.tz()); // 'UTC'
console.log("Is UTC:", utcDate.isUTC()); // true

// Test chaining - convert to Asia/Kolkata (UTC+5:30)
const kolkataDate = utcDate.tz("Asia/Kolkata");
console.log(
    "Date in Asia/Kolkata (chained):",
    kolkataDate.format("YYYY-MM-DD HH:mm:ss")
);
console.log("Kolkata hour:", kolkataDate.hour()); // Should be 15 (10 + 5:30)
console.log("Kolkata timezone:", kolkataDate.tz()); // 'Asia/Kolkata'
console.log("Kolkata offset:", kolkataDate.timezoneOffsetString()); // '+05:30'
console.log();

// 2. Convert to local timezone
console.log("2. Convert to Local Timezone:");
const localDate = utcDate.toLocal();
console.log("Original UTC:", utcDate.format("YYYY-MM-DD HH:mm:ss"));
console.log("Local time:", localDate.format("YYYY-MM-DD HH:mm:ss"));
console.log("Local timezone:", localDate.tz()); // 'local'
console.log("Is local:", localDate.isLocal()); // true
console.log();

// 3. Convert to specific IANA timezone
console.log("3. Convert to IANA Timezone:");
try {
    const nyDate = utcDate.toTimezone("America/New_York");
    console.log("Original UTC:", utcDate.format("YYYY-MM-DD HH:mm:ss"));
    console.log("New York time:", nyDate.format("YYYY-MM-DD HH:mm:ss"));
    console.log("Timezone:", nyDate.tz()); // 'America/New_York'
    console.log("IANA timezone:", nyDate.ianaTimezone()); // 'America/New_York'
} catch (error) {
    console.log("IANA timezone not available:", error.message);
}
console.log();

// 4. Timezone offset
console.log("4. Timezone Offset:");
console.log("UTC offset (minutes):", utcDate.timezoneOffset()); // 0
console.log("UTC offset (string):", utcDate.timezoneOffsetString()); // '+00:00'
console.log("Local offset (minutes):", localDate.timezoneOffset());
console.log("Local offset (string):", localDate.timezoneOffsetString());
console.log();

// 5. Convert back to UTC
console.log("5. Convert Back to UTC:");
const backToUTC = localDate.toUTC();
console.log("Local time:", localDate.format("YYYY-MM-DD HH:mm:ss"));
console.log("Back to UTC:", backToUTC.format("YYYY-MM-DD HH:mm:ss"));
console.log("Is UTC:", backToUTC.isUTC()); // true
console.log();

// 6. Global timezone configuration
console.log("6. Global Timezone Configuration:");
_tx.config({
    time: {
        timezone: "America/Los_Angeles"
    }
});
const pacificDate = _tx("2025-01-15T10:00:00Z");
console.log("Default timezone:", pacificDate.tz()); // 'America/Los_Angeles'
console.log("Date in Pacific:", pacificDate.format("YYYY-MM-DD HH:mm:ss"));
console.log();

// Reset to UTC
_tx.config({
    time: {
        timezone: "UTC"
    }
});
console.log("=== Timezone Examples Complete ===");
