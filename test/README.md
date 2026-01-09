# Test Suite

This directory contains unit tests for the 24x7 library.

## Running Tests

```bash
npm test
```

Or directly:

```bash
node test/index.js
```

## Test Structure

- `test/core/` - Core functionality tests
  - `datetime.test.js` - DateTime class tests
  - `factory.test.js` - Factory function (x) tests

- `test/plugins/` - Plugin tests
  - `range.test.js` - Date range plugin tests
  - `business.test.js` - Business days plugin tests
  - `format.test.js` - Format plugin tests
  - `timezone.test.js` - Timezone plugin tests
  - `interval.test.js` - Interval plugin tests

- `test/test-utils.js` - Test utilities and framework
- `test/index.js` - Test runner

## Test Framework

The test suite uses a lightweight custom test framework that works with ES modules:

- `describe(name, fn)` - Define a test suite
- `it(name, fn)` - Define a test case
- `assert` - Assertion utilities
  - `assert(condition, message)` - Basic assertion
  - `assert.throws(fn, ErrorType)` - Assert function throws
  - `assert.equal(actual, expected)` - Assert equality
  - `assert.deepEqual(actual, expected)` - Deep equality

## Adding New Tests

1. Create a new test file in the appropriate directory
2. Import the test utilities: `import { describe, it, assert } from '../test-utils.js'`
3. Import what you're testing from `../../src/index.js`
4. Write your tests using `describe()` and `it()`
5. Import the test file in `test/index.js`

Example:

```javascript
import x from '../../src/index.js';
import { describe, it, assert } from '../test-utils.js';

describe('My Feature', () => {
  it('should do something', () => {
    const dt =_tx('2025-01-15');
    assert(dt.year() === 2025);
  });
});
```

