/**
 * Configuration Examples
 *
 * Demonstrates the global configuration system
 */

import _tx from "../src/index.js";

console.log("=== Configuration Examples ===\n");

// 1. Get current config
console.log("1. Get Current Config:");
const currentConfig = _tx.config();
console.log("Current config:", currentConfig);
console.log();

// 2. Set configuration options
console.log("2. Set Configuration Options:");
_tx.config({
    immutable: false,
    weekends: [0, 6], // Sunday and Saturday
    holidays: ["2025-01-15", "2025-12-25"],
    inputFormat: "DD/MM/YYYY",
    outputFormat: "MMMM D, YYYY",
    freeze: false
});
console.log("Updated config:", _tx.config());
console.log();

// 3. Use inputFormat from config
console.log("3. Using inputFormat from Config:");
_tx.config({ inputFormat: "DD/MM/YYYY" });
const date1 = _tx("23/01/2025"); // Uses config inputFormat
console.log("Parsed with config format:", date1.format("YYYY-MM-DD"));
console.log();

// 4. Use outputFormat from config
console.log("4. Using outputFormat from Config:");
_tx.config({ outputFormat: "MMMM D, YYYY [at] hh:mm A" });
const date2 = _tx("2025-01-15T14:30:00");
console.log("Formatted with config format:", date2.format()); // No pattern = uses config
console.log("Formatted with explicit pattern:", date2.format("YYYY-MM-DD")); // Explicit overrides
console.log();

// 5. Use weekends and holidays from config
console.log("5. Using weekends and holidays from Config:");
_tx.config({
    weekends: [0, 6],
    holidays: ["2025-01-15", "2025-01-20"]
});

// These will use config defaults
const date3 = _tx("2025-01-10");
const result1 = date3.addBusinessDays(5); // Uses config weekends and holidays
console.log(
    "Add 5 business days (using config):",
    result1.format("YYYY-MM-DD")
);

const result2 = date3.isBusinessDay(); // Uses config weekends and holidays
console.log("Is business day (using config):", result2);
console.log();

// 6. Override config with explicit options
console.log("6. Override Config with Explicit Options:");
_tx.config({
    weekends: [0, 6],
    holidays: ["2025-01-15"]
});

const date4 = _tx("2025-01-10");
// Override config with explicit options
const result3 = date4.addBusinessDays(5, {
    weekends: [5, 6], // Override config
    holidays: ["2025-01-20"] // Override config
});
console.log("With override:", result3.format("YYYY-MM-DD"));

// Use config defaults
const result4 = date4.addBusinessDays(5); // Uses config
console.log("Using config:", result4.format("YYYY-MM-DD"));
console.log();

// 7. Freeze config
console.log("7. Freeze Config:");
_tx.config({ freeze: true }); // Freezes time to current moment
console.log("Time frozen:", _tx.isFrozen());
const frozen1 = _tx();
console.log("Frozen time:", frozen1.format("YYYY-MM-DD HH:mm:ss"));

// Wait a moment and check again
setTimeout(() => {
    const frozen2 = _tx();
    console.log("Still frozen:", frozen2.format("YYYY-MM-DD HH:mm:ss"));

    _tx.config({ freeze: false }); // Unfreezes
    console.log("Time unfrozen:", _tx.isFrozen());

    const unfrozen = _tx();
    console.log("Unfrozen time:", unfrozen.format("YYYY-MM-DD HH:mm:ss"));
}, 100);
console.log();

// 8. Reset config to defaults
console.log("8. Reset Config to Defaults:");
_tx.config({
    weekends: [0, 6],
    holidays: ["2025-01-15"],
    inputFormat: "DD/MM/YYYY",
    outputFormat: "YYYY-MM-DD"
});
console.log("Before reset:", _tx.config());

_tx.resetConfig();
console.log("After reset:", _tx.config());
console.log();

// 9. Partial config updates
console.log("9. Partial Config Updates:");
_tx.config({ weekends: [0, 6] });
console.log("Only weekends set:", _tx.config());

_tx.config({ holidays: ["2025-01-15"] });
console.log("Holidays added:", _tx.config());

_tx.config({ inputFormat: "DD/MM/YYYY" });
console.log("Input format set:", _tx.config());
console.log();

// 10. Real-world example: Application-wide config
console.log("10. Real-World Example: Application-Wide Config");
function setupAppConfig() {
    _tx.config({
        weekends: [0, 6], // Standard weekends
        holidays: [
            "2025-01-01", // New Year
            "2025-07-04", // Independence Day
            "2025-12-25" // Christmas
        ],
        inputFormat: "YYYY-MM-DD", // Standard input format
        outputFormat: "MMM D, YYYY", // User-friendly output
        freeze: false
    });
}

setupAppConfig();
console.log("App config:", _tx.config());

// Now all operations use these defaults
const appDate = _tx("2025-01-10");
console.log("Business days calculation uses app config");
console.log("Result:", appDate.addBusinessDays(5).format());
console.log();

console.log("=== Configuration Examples Complete ===");
