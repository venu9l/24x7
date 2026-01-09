import { DateTime } from '../core/datetime.js';
import { parseISODate, parseDate } from '../utils/parse.js';
import { resolveConfig } from '../core/config.js';

/**
 * Business-Aware Date Math Plugin
 * 
 * Provides business day calculations with:
 * - Custom weekend days
 * - Holiday exclusion
 * - Predictable behavior
 */

/**
 * Normalizes holiday input to a Set of timestamps (start of day)
 * @param {string[]|Date[]|DateTime[]} holidays - Array of holidays
 * @returns {Set<number>} Set of timestamps
 */
function normalizeHolidays(holidays) {
  if (!Array.isArray(holidays)) {
    return new Set();
  }

  const holidaySet = new Set();
  for (const holiday of holidays) {
    let date;
    if (holiday instanceof DateTime) {
      date = holiday.startOfDay();
    } else if (holiday instanceof Date) {
      date = new DateTime(holiday).startOfDay();
    } else if (typeof holiday === 'string') {
      // Try ISO format first
      try {
        date = new DateTime(parseISODate(holiday));
      } catch {
        // Fall back to regular parsing
        date = new DateTime(new Date(holiday)).startOfDay();
      }
    } else {
      continue;
    }
    holidaySet.add(date.getTime());
  }
  return holidaySet;
}

/**
 * Checks if a date is a weekend day
 * @param {DateTime} date - Date to check
 * @param {number[]} weekends - Array of day numbers (0=Sunday, 6=Saturday)
 * @returns {boolean} True if date is a weekend
 */
function isWeekend(date, weekends) {
  const dayOfWeek = date.day();
  return weekends.includes(dayOfWeek);
}

/**
 * Checks if a date is a holiday
 * @param {DateTime} date - Date to check
 * @param {Set<number>} holidays - Set of holiday timestamps
 * @returns {boolean} True if date is a holiday
 */
function isHoliday(date, holidays) {
  const dayStart = date.startOfDay().getTime();
  return holidays.has(dayStart);
}

/**
 * Checks if a date is a business day
 * @param {DateTime} date - Date to check
 * @param {Object} options - Options object
 * @param {number[]} options.weekends - Weekend days (default: [0, 6])
 * @param {Set<number>} options.holidays - Set of holiday timestamps
 * @returns {boolean} True if date is a business day
 */
function isBusinessDay(date, options) {
  const { weekends = [0, 6], holidays = new Set() } = options;
  return !isWeekend(date, weekends) && !isHoliday(date, holidays);
}

/**
 * Plugin installation function
 * @param {Function} DateTime - DateTime class
 */
function install(DateTime) {
  /**
   * Adds business days to the date, skipping weekends and holidays
   * @param {number} days - Number of business days to add
   * @param {Object} options - Options object
   * @param {number[]} [options.weekends=[0, 6]] - Weekend days (0=Sunday, 6=Saturday)
   * @param {string[]|Date[]|DateTime[]} [options.holidays=[]] - Array of holidays
   * @returns {DateTime} New DateTime instance
   * 
   * @example
   * _tx('2025-01-10')
   *   .addBusinessDays(5, {
   *     weekends: [0, 6],
   *     holidays: ['2025-01-15']
   *   })
   */
  DateTime.prototype.addBusinessDays = function(days, options = {}) {
    if (typeof days !== 'number') {
      throw new TypeError('addBusinessDays() expects a number');
    }

    // Resolve config with instance config
    const config = resolveConfig(this._config || {});
    
    // Get defaults from calendar config
    const {
      weekends = options.weekends !== undefined 
        ? options.weekends 
        : (config.calendar?.weekends || [0, 6]),
      holidays = options.holidays !== undefined 
        ? options.holidays 
        : (config.calendar?.holidays || [])
    } = options;

    // Validate weekends
    if (!Array.isArray(weekends)) {
      throw new TypeError('weekends must be an array');
    }
    if (!weekends.every(d => typeof d === 'number' && d >= 0 && d <= 6)) {
      throw new TypeError('weekends must be an array of numbers 0-6');
    }

    // Normalize holidays
    const holidaySet = normalizeHolidays(holidays);

    let current = this;
    let remaining = Math.abs(days);
    const direction = days >= 0 ? 1 : -1;

    while (remaining > 0) {
      current = current.addDays(direction);
      if (isBusinessDay(current, { weekends, holidays: holidaySet })) {
        remaining--;
      }
    }

    return current;
  };

  /**
   * Subtracts business days from the date
   * @param {number} days - Number of business days to subtract
   * @param {Object} options - Options object (same as addBusinessDays)
   * @returns {DateTime} New DateTime instance
   */
  DateTime.prototype.subtractBusinessDays = function(days, options = {}) {
    return this.addBusinessDays(-days, options);
  };

  /**
   * Checks if this date is a business day
   * @param {Object} options - Options object
   * @param {number[]} [options.weekends=[0, 6]] - Weekend days
   * @param {string[]|Date[]|DateTime[]} [options.holidays=[]] - Array of holidays
   * @returns {boolean} True if date is a business day
   */
  DateTime.prototype.isBusinessDay = function(options = {}) {
    // Resolve config with instance config
    const config = resolveConfig(this._config || {});
    
    const {
      weekends = options.weekends !== undefined 
        ? options.weekends 
        : (config.calendar?.weekends || [0, 6]),
      holidays = options.holidays !== undefined 
        ? options.holidays 
        : (config.calendar?.holidays || [])
    } = options;

    const holidaySet = normalizeHolidays(holidays);
    return isBusinessDay(this, { weekends, holidays: holidaySet });
  };

  /**
   * Counts business days between this date and another date
   * @param {DateTime|Date|string|number} end - End date
   * @param {Object} options - Options object
   * @param {number[]} [options.weekends=[0, 6]] - Weekend days
   * @param {string[]|Date[]|DateTime[]} [options.holidays=[]] - Array of holidays
   * @returns {number} Number of business days (exclusive of end date)
   */
  DateTime.prototype.businessDaysUntil = function(end, options = {}) {
    let endDate;
    if (end instanceof DateTime) {
      endDate = end;
    } else {
      endDate = new DateTime(parseDate(end));
    }

    // Resolve config with instance config
    const config = resolveConfig(this._config || {});
    
    const {
      weekends = options.weekends !== undefined 
        ? options.weekends 
        : (config.calendar?.weekends || [0, 6]),
      holidays = options.holidays !== undefined 
        ? options.holidays 
        : (config.calendar?.holidays || [])
    } = options;

    const holidaySet = normalizeHolidays(holidays);

    let current = this.startOfDay();
    const target = endDate.startOfDay();
    let count = 0;

    // Determine direction
    const direction = current.getTime() <= target.getTime() ? 1 : -1;

    while (current.getTime() !== target.getTime()) {
      if (isBusinessDay(current, { weekends, holidays: holidaySet })) {
        count += direction;
      }
      current = current.addDays(direction);
    }

    return count;
  };
}

export default install;

