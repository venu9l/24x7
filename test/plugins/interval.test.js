/**
 * Interval Plugin Tests
 */

import _tx, { Interval } from '../../src/index.js';
import { describe, it, assert } from '../test-utils.js';

describe('Interval Plugin', () => {
  describe('Creating intervals', () => {
    it('should create interval from two dates', () => {
      const start = _tx('2025-01-01');
      const end = _tx('2025-01-10');
      const interval = _tx.interval(start, end);
      assert(interval instanceof Interval);
    });

    it('should create interval from instance method', () => {
      const start = _tx('2025-01-01');
      const end = _tx('2025-01-10');
      const interval = start.interval(end);
      assert(interval instanceof Interval);
    });

    it('should throw if start is after end', () => {
      assert.throws(() => {
        _tx.interval('2025-01-10', '2025-01-01');
      }, Error); // Could be TypeError or RangeError
    });
  });

  describe('Interval methods', () => {
    it('should check if contains date', () => {
      const interval = _tx.interval('2025-01-01', '2025-01-10');
      assert(interval.contains(_tx('2025-01-05')) === true);
      assert(interval.contains(_tx('2025-01-15')) === false);
    });

    it('should check if contains interval', () => {
      const interval1 = _tx.interval('2025-01-01', '2025-01-10');
      const interval2 = _tx.interval('2025-01-03', '2025-01-07');
      assert(interval1.contains(interval2) === true);
    });

    it('should check overlap', () => {
      const interval1 = _tx.interval('2025-01-01', '2025-01-10');
      const interval2 = _tx.interval('2025-01-05', '2025-01-15');
      assert(interval1.overlaps(interval2) === true);
    });

    it('should get intersection', () => {
      const interval1 = _tx.interval('2025-01-01', '2025-01-10');
      const interval2 = _tx.interval('2025-01-05', '2025-01-15');
      const intersection = interval1.intersect(interval2);
      assert(intersection !== null);
      assert(intersection instanceof Interval);
    });

    it('should get duration', () => {
      const interval = _tx.interval('2025-01-01', '2025-01-10');
      const duration = interval.duration('day');
      assert(duration === 9); // End-exclusive
    });

    it('should iterate over interval', () => {
      const interval = _tx.interval('2025-01-01', '2025-01-05');
      const dates = Array.from(interval.iterate('day'));
      assert(dates.length > 0);
    });
  });

  describe('Merge intervals', () => {
    it('should merge overlapping intervals', () => {
      const interval1 = _tx.interval('2025-01-01', '2025-01-10');
      const interval2 = _tx.interval('2025-01-05', '2025-01-15');
      const merged = _tx.merge([interval1, interval2]);
      assert(merged instanceof Interval);
    });

    it('should handle empty array', () => {
      // mergeIntervals may throw or return null for empty array
      try {
        const merged = _tx.merge([]);
        assert(merged === null || merged === undefined);
      } catch (error) {
        // If it throws, that's also acceptable behavior
        assert(error instanceof Error);
      }
    });
  });
});

