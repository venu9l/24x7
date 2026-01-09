/**
 * Test Runner
 * 
 * Run all tests: node test/index.js
 */

import './core/datetime.test.js';
import './core/factory.test.js';
import './plugins/range.test.js';
import './plugins/business.test.js';
import './plugins/format.test.js';
import './plugins/timezone.test.js';
import './plugins/interval.test.js';

import { getResults } from './test-utils.js';

const results = getResults();
console.log('\n' + '='.repeat(50));
console.log(`Tests: ${results.total} | Passed: ${results.passed} | Failed: ${results.failed}`);
console.log('='.repeat(50));

if (results.failed > 0) {
  process.exit(1);
} else {
  process.exit(0);
}

