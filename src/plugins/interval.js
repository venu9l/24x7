import { DateTime } from '../core/datetime.js';
import { parseDate } from '../utils/parse.js';
import { resolveConfig } from '../core/config.js';

/**
 * Interval Plugin
 * 
 * Provides first-class interval functionality with:
 * - End-exclusive intervals by default
 * - Overlap detection
 * - Intersection and clamping
 * - Splitting and iteration
 * - Duration calculations
 */

/**
 * Interval class for representing time intervals
 */
class Interval {
  /**
   * Creates a new Interval
   * @param {DateTime|Date|string|number} start - Start date (inclusive)
   * @param {DateTime|Date|string|number} end - End date (exclusive by default)
   * @param {Object} config - Configuration overrides
   */
  constructor(start, end, config = {}) {
    // Normalize start
    if (start instanceof DateTime) {
      this._start = start;
    } else {
      const startDate = parseDate(start);
      this._start = new DateTime(startDate);
    }

    // Normalize end
    if (end instanceof DateTime) {
      this._end = end;
    } else {
      const endDate = parseDate(end);
      this._end = new DateTime(endDate);
    }

    // Resolve configuration
    this._config = resolveConfig(config);
    const intervalConfig = this._config.intervals || {};

    // Validate that start < end (unless allowZeroDuration)
    if (this._start.getTime() > this._end.getTime()) {
      if (!intervalConfig.allowZeroDuration) {
        throw new RangeError('Start date must be before or equal to end date');
      }
    }

    if (this._start.getTime() === this._end.getTime() && !intervalConfig.allowZeroDuration) {
      throw new RangeError('Zero-duration intervals are not allowed');
    }

    this._inclusive = intervalConfig.inclusive !== undefined 
      ? intervalConfig.inclusive 
      : false;
  }

  /**
   * Gets the start date
   * @returns {DateTime} Start date
   */
  start() {
    return this._start;
  }

  /**
   * Gets the end date
   * @returns {DateTime} End date
   */
  end() {
    return this._end;
  }

  /**
   * Checks if the interval contains a date or interval
   * @param {DateTime|Date|string|number|Interval} value - Date or interval to check
   * @returns {boolean} True if value is within interval
   */
  contains(value) {
    if (value instanceof Interval) {
      // Check if this interval contains another interval
      const startContained = this._containsDate(value._start, true);
      const endContained = this._containsDate(value._end, !value._inclusive);
      return startContained && endContained;
    } else {
      // Check if this interval contains a date
      return this._containsDate(value, true);
    }
  }

  /**
   * Internal method to check if a date is contained
   * @private
   */
  _containsDate(date, inclusiveStart = true) {
    let dateTime;
    if (date instanceof DateTime) {
      dateTime = date;
    } else {
      const parsed = parseDate(date);
      dateTime = new DateTime(parsed);
    }

    const dateTimeMs = dateTime.getTime();
    const startMs = this._start.getTime();
    const endMs = this._end.getTime();

    if (this._inclusive) {
      // End-inclusive: [start, end]
      return dateTimeMs >= startMs && dateTimeMs <= endMs;
    } else {
      // End-exclusive: [start, end)
      return dateTimeMs >= startMs && dateTimeMs < endMs;
    }
  }

  /**
   * Checks if this interval overlaps with another interval
   * @param {Interval} other - Other interval to check
   * @param {Object} options - Options
   * @returns {boolean} True if intervals overlap
   */
  overlaps(other, options = {}) {
    if (!(other instanceof Interval)) {
      throw new TypeError('overlaps() expects an Interval instance');
    }

    const intervalConfig = this._config.intervals || {};
    const overlapConfig = intervalConfig.overlap || {};
    const inclusive = options.inclusive !== undefined 
      ? options.inclusive 
      : overlapConfig.inclusive !== undefined 
        ? overlapConfig.inclusive 
        : false;

    const start1 = this._start.getTime();
    const end1 = this._inclusive ? this._end.getTime() : this._end.getTime() - 1;
    const start2 = other._start.getTime();
    const end2 = other._inclusive ? other._end.getTime() : other._end.getTime() - 1;

    if (inclusive) {
      // Inclusive: end === start is overlap
      return start1 <= end2 && start2 <= end1;
    } else {
      // Exclusive: end === start is NOT overlap
      return start1 < end2 && start2 < end1;
    }
  }

  /**
   * Returns the intersection of this interval with another interval
   * @param {Interval} other - Other interval
   * @returns {Interval|null} Intersection interval or null if no overlap
   */
  intersect(other) {
    if (!(other instanceof Interval)) {
      throw new TypeError('intersect() expects an Interval instance');
    }

    if (!this.overlaps(other)) {
      return null;
    }

    const start1 = this._start.getTime();
    const end1 = this._end.getTime();
    const start2 = other._start.getTime();
    const end2 = other._end.getTime();

    const intersectionStart = start1 > start2 ? this._start : other._start;
    const intersectionEnd = end1 < end2 ? this._end : other._end;

    return new Interval(intersectionStart, intersectionEnd, this._config);
  }

  /**
   * Clamps another interval to fit within this interval
   * @param {Interval} other - Interval to clamp
   * @returns {Interval} Clamped interval
   */
  clamp(other) {
    if (!(other instanceof Interval)) {
      throw new TypeError('clamp() expects an Interval instance');
    }

    const start1 = this._start.getTime();
    const end1 = this._end.getTime();
    const start2 = other._start.getTime();
    const end2 = other._end.getTime();

    let clampedStart = other._start;
    let clampedEnd = other._end;

    if (start2 < start1) {
      clampedStart = this._start;
    }

    if (end2 > end1) {
      clampedEnd = this._end;
    }

    return new Interval(clampedStart, clampedEnd, this._config);
  }

  /**
   * Splits the interval by a unit or duration
   * @param {string|number} unitOrDuration - Unit ('day', 'hour', etc.) or duration in milliseconds
   * @returns {Interval[]} Array of intervals
   */
  splitBy(unitOrDuration) {
    const intervalConfig = this._config.intervals || {};
    const keepRemainder = intervalConfig.splitRemainder !== false;

    let durationMs;
    if (typeof unitOrDuration === 'number') {
      durationMs = unitOrDuration;
    } else {
      // Parse unit string
      durationMs = this._parseUnit(unitOrDuration);
    }

    if (durationMs <= 0) {
      throw new RangeError('Split duration must be positive');
    }

    const intervals = [];
    let current = this._start;
    const endTime = this._end.getTime();

    while (current.getTime() < endTime) {
      const next = current.add(durationMs);
      const nextTime = next.getTime();

      if (nextTime >= endTime) {
        // Last interval (remainder)
        if (keepRemainder && current.getTime() < endTime) {
          intervals.push(new Interval(current, this._end, this._config));
        }
        break;
      }

      intervals.push(new Interval(current, next, this._config));
      current = next;
    }

    return intervals;
  }

  /**
   * Iterates over the interval by unit
   * @param {string} unit - Unit to iterate by ('day', 'hour', 'minute', etc.)
   * @yields {DateTime} Each date in the interval
   */
  *iterate(unit) {
    const durationMs = this._parseUnit(unit);
    let current = this._start;
    const endTime = this._end.getTime();

    while (current.getTime() < endTime) {
      yield current;
      current = current.add(durationMs);
      
      if (current.getTime() >= endTime) {
        break;
      }
    }
  }

  /**
   * Gets the duration of the interval
   * @param {string} unit - Unit to return duration in ('ms', 's', 'minute', 'hour', 'day', etc.)
   * @returns {number} Duration in the specified unit
   */
  duration(unit = 'ms') {
    const startMs = this._start.getTime();
    const endMs = this._end.getTime();
    const diffMs = endMs - startMs;

    if (unit === 'ms') {
      return diffMs;
    }

    return this._convertDuration(diffMs, unit);
  }


  /**
   * Parses a unit string to milliseconds
   * @private
   */
  _parseUnit(unit) {
    const unitMap = {
      'ms': 1,
      'millisecond': 1,
      's': 1000,
      'second': 1000,
      'minute': 60 * 1000,
      'hour': 60 * 60 * 1000,
      'day': 24 * 60 * 60 * 1000,
      'week': 7 * 24 * 60 * 60 * 1000,
      'month': 30 * 24 * 60 * 60 * 1000, // Approximate
      'year': 365 * 24 * 60 * 60 * 1000  // Approximate
    };

    const normalized = unit.toLowerCase();
    if (unitMap[normalized]) {
      return unitMap[normalized];
    }

    throw new TypeError(`Unknown unit: ${unit}`);
  }

  /**
   * Converts duration from milliseconds to specified unit
   * @private
   */
  _convertDuration(ms, unit) {
    const unitMap = {
      'ms': 1,
      'millisecond': 1,
      's': 1000,
      'second': 1000,
      'minute': 60 * 1000,
      'hour': 60 * 60 * 1000,
      'day': 24 * 60 * 60 * 1000,
      'week': 7 * 24 * 60 * 60 * 1000,
      'month': 30 * 24 * 60 * 60 * 1000,
      'year': 365 * 24 * 60 * 60 * 1000
    };

    const normalized = unit.toLowerCase();
    if (unitMap[normalized]) {
      return ms / unitMap[normalized];
    }

    throw new TypeError(`Unknown unit: ${unit}`);
  }
}

/**
 * Merges multiple intervals into a single interval
 * @param {Interval[]} intervals - Array of intervals to merge
 * @returns {Interval} Merged interval
 */
export function mergeIntervals(intervals) {
  if (!Array.isArray(intervals) || intervals.length === 0) {
    throw new TypeError('merge() expects a non-empty array of intervals');
  }

  if (!intervals.every(i => i instanceof Interval)) {
    throw new TypeError('All items must be Interval instances');
  }

  let earliestStart = intervals[0]._start;
  let latestEnd = intervals[0]._end;

  for (const interval of intervals) {
    if (interval._start.getTime() < earliestStart.getTime()) {
      earliestStart = interval._start;
    }
    if (interval._end.getTime() > latestEnd.getTime()) {
      latestEnd = interval._end;
    }
  }

  return new Interval(earliestStart, latestEnd, intervals[0]._config);
}

/**
 * Plugin installation function
 * @param {Function} DateTime - DateTime class
 */
function install(DateTime) {
  /**
   * Creates an interval from this date to another date
   * @param {DateTime|Date|string|number} end - End date
   * @returns {Interval} A new Interval instance
   */
  DateTime.prototype.interval = function(end) {
    return new Interval(this, end, this._config || {});
  };

  // Attach static method to DateTime class
  DateTime.interval = function(start, end, config = {}) {
    return new Interval(start, end, config);
  };
}

export { Interval };
export default install;

