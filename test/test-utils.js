/**
 * Simple Test Utilities
 * 
 * A lightweight test framework for ES modules
 */

let currentSuite = null;
let testResults = {
  passed: 0,
  failed: 0,
  total: 0
};

const assertions = {
  assert(condition, message = 'Assertion failed') {
    if (!condition) {
      throw new Error(message);
    }
  },

  throws(fn, expectedError = Error) {
    try {
      fn();
      throw new Error('Expected function to throw');
    } catch (error) {
      if (!(error instanceof expectedError)) {
        throw new Error(`Expected ${expectedError.name}, got ${error.constructor.name}`);
      }
    }
  },

  equal(actual, expected, message) {
    if (actual !== expected) {
      throw new Error(message || `Expected ${expected}, got ${actual}`);
    }
  },

  deepEqual(actual, expected, message) {
    const actualStr = JSON.stringify(actual);
    const expectedStr = JSON.stringify(expected);
    if (actualStr !== expectedStr) {
      throw new Error(message || `Expected ${expectedStr}, got ${actualStr}`);
    }
  }
};

export function describe(suiteName, fn) {
  currentSuite = suiteName;
  console.log(`\n${suiteName}`);
  try {
    fn();
  } catch (error) {
    console.error(`  ❌ Suite failed: ${error.message}`);
    testResults.failed++;
  }
  currentSuite = null;
}

export function it(testName, fn) {
  testResults.total++;
  try {
    fn();
    console.log(`  ✓ ${testName}`);
    testResults.passed++;
  } catch (error) {
    console.error(`  ✗ ${testName}`);
    console.error(`    ${error.message}`);
    testResults.failed++;
  }
}

export const assert = Object.assign(
  (condition, message) => assertions.assert(condition, message),
  assertions
);

export function runTests() {
  console.log('Running tests...\n');
  return testResults;
}

export function getResults() {
  return testResults;
}

