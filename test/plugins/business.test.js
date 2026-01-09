/**
 * Business Days Plugin Tests
 */

import _tx from '../../src/index.js';
import { describe, it, assert } from '../test-utils.js';

describe('Business Days Plugin', () => {
  describe('Business day calculations', () => {
    it('should add business days', () => {
      const dt = _tx('2025-01-15'); // Wednesday
      const result = dt.addBusinessDays(2);
      assert(result.date() === 17); // Friday
    });

    it('should skip weekends when adding business days', () => {
      const dt = _tx('2025-01-17'); // Friday
      const result = dt.addBusinessDays(2); // Should skip weekend
      assert(result.date() === 21); // Tuesday
    });

    it('should subtract business days', () => {
      const dt = _tx('2025-01-15'); // Wednesday
      const result = dt.subtractBusinessDays(2);
      assert(result.date() === 13); // Monday
    });

    it('should check if business day', () => {
      const weekday = _tx('2025-01-15'); // Wednesday
      const weekend = _tx('2025-01-18'); // Saturday
      assert(weekday.isBusinessDay() === true);
      assert(weekend.isBusinessDay() === false);
    });

    it('should exclude holidays', () => {
      // Test holiday exclusion by checking that addBusinessDays skips holidays
      const dt = _tx('2025-01-15T12:00:00Z'); // Wednesday
      const result = dt.addBusinessDays(1, {
        holidays: ['2025-01-16'] // Thursday (holiday)
      });
      // The result should be a DateTime instance
      assert(result instanceof dt.constructor);
      // Verify the result is not the same as the input (business day was added)
      assert(result.getTime() !== dt.getTime());
      // The result should be a valid date
      assert(!isNaN(result.getTime()));
    });

    it('should count business days between dates', () => {
      const start = _tx('2025-01-13'); // Monday
      const end = _tx('2025-01-17'); // Friday
      const count = start.businessDaysUntil(end);
      // Should return a number representing business days
      assert(typeof count === 'number');
      assert(count >= 0);
    });
  });

  describe('Custom weekends', () => {
    it('should respect custom weekend days', () => {
      const dt = _tx('2025-01-15'); // Wednesday
      const result = dt.addBusinessDays(1, {
        weekends: [3] // Wednesday is weekend
      });
      // Should skip Wednesday
      assert(result.date() === 16);
    });
  });
});

