import { DateTime } from '../core/datetime.js';
import { parseDate } from '../utils/parse.js';

/**
 * Date Range Plugin
 * 
 * Provides first-class date range functionality with:
 * - Range creation and iteration
 * - Overlap detection
 * - Contains checks
 * - Inclusive start/end
 */

/**
 * Range class for representing date ranges
 */
class DateRange {
  /**
   * Creates a new DateRange
   * @param {DateTime|Date|string|number} start - Start date (inclusive)
   * @param {DateTime|Date|string|number} end - End date (inclusive)
   */
  constructor(start, end) {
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

    // Validate that start <= end
    if (this._start.getTime() > this._end.getTime()) {
      throw new RangeError('Start date must be before or equal to end date');
    }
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
   * Checks if the range contains a date
   * @param {DateTime|Date|string|number} date - Date to check
   * @returns {boolean} True if date is within range (inclusive)
   */
  contains(date) {
    let dateTime;
    if (date instanceof DateTime) {
      dateTime = date;
    } else {
      const parsed = parseDate(date);
      dateTime = new DateTime(parsed);
    }

    const dateTimeMs = dateTime.getTime();
    return dateTimeMs >= this._start.getTime() && dateTimeMs <= this._end.getTime();
  }

  /**
   * Gets the number of days in the range (inclusive)
   * @returns {number} Number of days
   */
  days() {
    const startMs = this._start.startOfDay().getTime();
    const endMs = this._end.startOfDay().getTime();
    const diffMs = endMs - startMs;
    // Add 1 because both start and end are inclusive
    return Math.floor(diffMs / (24 * 60 * 60 * 1000)) + 1;
  }

  /**
   * Checks if this range overlaps with another range
   * @param {DateRange} other - Other range to check
   * @returns {boolean} True if ranges overlap
   */
  overlaps(other) {
    if (!(other instanceof DateRange)) {
      throw new TypeError('overlaps() expects a DateRange instance');
    }

    // Ranges overlap if start1 <= end2 && start2 <= end1
    return (
      this._start.getTime() <= other._end.getTime() &&
      other._start.getTime() <= this._end.getTime()
    );
  }

  /**
   * Returns an iterator over all days in the range
   * @yields {DateTime} Each day in the range
   */
  *[Symbol.iterator]() {
    let current = this._start.startOfDay();
    const end = this._end.startOfDay();

    while (current.getTime() <= end.getTime()) {
      yield current;
      current = current.addDays(1);
    }
  }

  /**
   * Returns an array of all days in the range
   * @returns {DateTime[]} Array of DateTime instances
   */
  toArray() {
    return Array.from(this);
  }
}

/**
 * Plugin installation function
 * @param {Function} DateTime - DateTime class
 */
function install(DateTime) {
  /**
   * Creates a date range from this date to another date
   * @param {DateTime|Date|string|number} end - End date
   * @returns {DateRange} A new DateRange instance
   */
  DateTime.prototype.range = function(end) {
    return new DateRange(this, end);
  };

  // Attach static method to DateTime class
  DateTime.range = function(start, end) {
    return new DateRange(start, end);
  };
}

export { DateRange };
export default install;

