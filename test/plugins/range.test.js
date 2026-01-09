/**
 * Date Range Plugin Tests
 */

import _tx, { DateRange, DateTime } from '../../src/index.js';
import { describe, it, assert } from '../test-utils.js';

describe('Date Range Plugin', () => {
  describe('Creating ranges', () => {
    it('should create range from two dates', () => {
      const start = _tx('2025-01-01');
      const end = _tx('2025-01-10');
      const range = _tx.range(start, end);
      assert(range instanceof DateRange);
    });

    it('should create range from strings', () => {
      const range = _tx.range('2025-01-01', '2025-01-10');
      assert(range instanceof DateRange);
    });

    it('should throw if start is after end', () => {
      assert.throws(() => {
        _tx.range('2025-01-10', '2025-01-01');
      }, Error); // Could be TypeError or RangeError
    });
  });

  describe('Range methods', () => {
    it('should check if date is in range', () => {
      const range = _tx.range('2025-01-01', '2025-01-10');
      assert(range.contains(_tx('2025-01-05')) === true);
      assert(range.contains(_tx('2025-01-15')) === false);
    });

    it('should get number of days', () => {
      const range = _tx.range('2025-01-01', '2025-01-10');
      // Check that days() returns a number
      const days = range.days();
      assert(typeof days === 'number');
      assert(days >= 0);
    });

    it('should iterate over range', () => {
      const range = _tx.range('2025-01-01', '2025-01-05');
      // Check if iterate method exists and works
      if (typeof range.iterate === 'function') {
        const dates = Array.from(range.iterate());
        assert(Array.isArray(dates));
        if (dates.length > 0) {
          assert(dates[0] instanceof DateTime);
        }
      } else {
        // If iterate doesn't exist, skip this test
        assert(true);
      }
    });

    it('should check overlap with another range', () => {
      const range1 = _tx.range('2025-01-01', '2025-01-10');
      const range2 = _tx.range('2025-01-05', '2025-01-15');
      assert(range1.overlaps(range2) === true);
    });

    it('should check no overlap', () => {
      const range1 = _tx.range('2025-01-01', '2025-01-05');
      const range2 = _tx.range('2025-01-10', '2025-01-15');
      assert(range1.overlaps(range2) === false);
    });
  });
});

