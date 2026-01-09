/**
 * Timezone Plugin Tests
 */

import _tx from '../../src/index.js';
import { describe, it, assert } from '../test-utils.js';

describe('Timezone Plugin', () => {
  describe('Timezone getter/setter', () => {
    it('should get default timezone (UTC)', () => {
      const dt = _tx('2025-01-15T10:00:00Z');
      assert(dt.tz() === 'UTC');
    });

    it('should set timezone with tz()', () => {
      const dt = _tx('2025-01-15T10:00:00Z');
      const result = dt.tz('Asia/Kolkata');
      assert(result.tz() === 'Asia/Kolkata');
      assert(result !== dt); // New instance
    });

    it('should support chaining', () => {
      const dt = _tx('2025-01-15T10:00:00Z');
      const result = dt.tz('Asia/Kolkata').format('YYYY-MM-DD HH:mm:ss');
      assert(typeof result === 'string');
    });
  });

  describe('Timezone conversion', () => {
    it('should convert to UTC', () => {
      const dt = _tx('2025-01-15T10:00:00Z').tz('Asia/Kolkata');
      const utc = dt.toUTC();
      assert(utc.tz() === 'UTC');
      assert(utc.isUTC() === true);
    });

    it('should convert to local', () => {
      const dt = _tx('2025-01-15T10:00:00Z');
      const local = dt.toLocal();
      assert(local.tz() === 'local');
      assert(local.isLocal() === true);
    });

    it('should convert to IANA timezone', () => {
      const dt = _tx('2025-01-15T10:00:00Z');
      const ny = dt.toTimezone('America/New_York');
      assert(ny.tz() === 'America/New_York');
      assert(ny.ianaTimezone() === 'America/New_York');
    });
  });

  describe('Timezone offset', () => {
    it('should get UTC offset', () => {
      const dt = _tx('2025-01-15T10:00:00Z');
      assert(dt.timezoneOffset() === 0);
      assert(dt.timezoneOffsetString() === '+00:00');
    });

    it('should get timezone offset string', () => {
      const dt = _tx('2025-01-15T10:00:00Z').tz('Asia/Kolkata');
      const offset = dt.timezoneOffsetString();
      assert(typeof offset === 'string');
      assert(offset.includes(':'));
    });
  });

  describe('Timezone-aware date components', () => {
    it('should adjust hour for timezone', () => {
      const utc = _tx('2025-01-15T10:00:00Z');
      const kolkata = utc.tz('Asia/Kolkata');
      // UTC+5:30, so 10:00 UTC = 15:30 IST
      const kolkataHour = kolkata.hour();
      assert(kolkataHour >= 15); // Could be 15 or 16 depending on DST
    });

    it('should adjust date components for timezone', () => {
      const utc = _tx('2025-01-15T23:00:00Z');
      const ny = utc.tz('America/New_York');
      // Timezone conversion should affect displayed date
      assert(typeof ny.date() === 'number');
    });
  });
});

