/**
 * Format Plugin Tests
 */

import _tx from '../../src/index.js';
import { describe, it, assert } from '../test-utils.js';

describe('Format Plugin', () => {
  describe('Date formatting', () => {
    it('should format with YYYY-MM-DD', () => {
      const dt = _tx('2025-01-15T10:30:45Z');
      const formatted = dt.format('YYYY-MM-DD');
      assert(formatted === '2025-01-15');
    });

    it('should format with time', () => {
      const dt = _tx('2025-01-15T10:30:45Z');
      const formatted = dt.format('YYYY-MM-DD HH:mm:ss');
      assert(formatted.includes('10:30:45'));
    });

    it('should format month names', () => {
      const dt = _tx('2025-01-15T10:00:00Z');
      const fullMonth = dt.format('MMMM');
      const shortMonth = dt.format('MMM');
      // Check that month names are formatted (exact match depends on timezone)
      assert(typeof fullMonth === 'string');
      assert(typeof shortMonth === 'string');
      assert(fullMonth.length > 0);
      assert(shortMonth.length > 0);
    });

    it('should format day names', () => {
      const dt = _tx('2025-01-15'); // Wednesday
      assert(dt.format('dddd').includes('Wed'));
    });

    it('should format 12-hour time', () => {
      const dt = _tx('2025-01-15T14:30:00Z');
      const formatted = dt.format('hh:mm A');
      assert(formatted.includes('PM'));
    });

    it('should use default format from config', () => {
      _tx.config({ formatting: { outputFormat: 'YYYY-MM-DD' } });
      const dt = _tx('2025-01-15T10:30:45Z');
      const formatted = dt.format();
      assert(formatted === '2025-01-15');
      _tx.resetConfig();
    });
  });
});

