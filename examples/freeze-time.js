/**
 * Freeze Time Examples
 *
 * Demonstrates deterministic time control for testing:
 * - Freezing time
 * - Unfreezing time
 * - Testing scenarios
 */

import _tx from "../src/index.js";

console.log("=== Freeze Time Examples ===\n");

// 1. Basic freeze/unfreeze
console.log("1. Basic Freeze/Unfreeze:");
console.log("Before freeze:", _tx().format("YYYY-MM-DD HH:mm:ss"));

_tx.freeze("2025-01-15T10:00:00");
console.log("After freeze:", _tx().format("YYYY-MM-DD HH:mm:ss"));

_tx.unfreeze();
console.log("After unfreeze:", _tx().format("YYYY-MM-DD HH:mm:ss"));
console.log();

// 2. Freeze with different input types
console.log("2. Freeze with Different Input Types:");
_tx.freeze("2025-01-15");
console.log("Frozen with string:", _tx().format("YYYY-MM-DD"));

_tx.freeze(new Date("2025-01-20"));
console.log("Frozen with Date:", _tx().format("YYYY-MM-DD"));

_tx.freeze(1705334400000);
console.log("Frozen with timestamp:", _tx().format("YYYY-MM-DD"));

_tx.unfreeze();
console.log();

// 3. Testing scenario: Order processing
console.log("3. Testing Scenario: Order Processing");
_tx.freeze("2025-01-15T10:00:00");

const orderDate = _tx();
const deliveryDate = orderDate.addBusinessDays(5, {
    weekends: [0, 6]
});

console.log("Frozen time:", orderDate.format("YYYY-MM-DD HH:mm:ss"));
console.log("Order date:", orderDate.format("YYYY-MM-DD"));
console.log("Expected delivery:", deliveryDate.format("YYYY-MM-DD"));

_tx.unfreeze();
console.log();

// 4. Testing scenario: Promotion validation
console.log("4. Testing Scenario: Promotion Validation");
function isPromotionActive(promotionStart, promotionEnd) {
    const today = _tx();
    const range = _tx(promotionStart).range(promotionEnd);
    return range.contains(today);
}

_tx.freeze("2025-01-10");
console.log("Frozen time:", _tx().format("YYYY-MM-DD"));
console.log("Promotion: 2025-01-01 to 2025-01-31");
console.log("Is active:", isPromotionActive("2025-01-01", "2025-01-31"));

_tx.freeze("2025-02-01");
console.log("Frozen time:", _tx().format("YYYY-MM-DD"));
console.log("Is active:", isPromotionActive("2025-01-01", "2025-01-31"));

_tx.unfreeze();
console.log();

// 5. Testing scenario: Time progression
console.log("5. Testing Scenario: Time Progression");
const dates = [];

_tx.freeze("2025-01-01");
dates.push(_tx().format("YYYY-MM-DD"));

_tx.freeze("2025-01-02");
dates.push(_tx().format("YYYY-MM-DD"));

_tx.freeze("2025-01-03");
dates.push(_tx().format("YYYY-MM-DD"));

console.log("Simulated dates:", dates.join(" -> "));
_tx.unfreeze();
console.log();

// 6. Check if time is frozen
console.log("6. Check if Time is Frozen:");
console.log("Is frozen (before):", _tx.isFrozen());

_tx.freeze("2025-01-15");
console.log("Is frozen (after freeze):", _tx.isFrozen());

_tx.unfreeze();
console.log("Is frozen (after unfreeze):", _tx.isFrozen());
console.log();

// 7. Testing pattern: Before/After hooks simulation
console.log("7. Testing Pattern: Before/After Hooks");
function setupTest() {
    _tx.freeze("2025-01-15T10:00:00");
    console.log(
        "Test setup: Time frozen to",
        _tx().format("YYYY-MM-DD HH:mm:ss")
    );
}

function teardownTest() {
    _tx.unfreeze();
    console.log("Test teardown: Time unfrozen");
}

setupTest();
const testDate = _tx();
console.log("Test uses frozen time:", testDate.format("YYYY-MM-DD HH:mm:ss"));
teardownTest();
console.log();

// 8. Real-world test example structure
console.log("8. Real-World Test Example Structure");
console.log("// Jest/Mocha/Vitest pattern:");
console.log(`
describe('My Feature', () => {
  beforeEach(() => {
    _tx.freeze('2025-01-15');
  });

  afterEach(() => {
    _tx.unfreeze();
  });

  it('should work with frozen time', () => {
    const date =_tx();
    expect(date.format('YYYY-MM-DD')).toBe('2025-01-15');
  });
});
`);
console.log();

console.log("=== Freeze Time Examples Complete ===");
