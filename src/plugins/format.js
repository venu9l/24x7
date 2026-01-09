/**
 * Format Plugin
 * 
 * Provides date formatting functionality with common patterns.
 */

import { resolveConfig } from '../core/config.js';

/**
 * Pads a number with leading zeros
 * @param {number} num - Number to pad
 * @param {number} length - Desired length
 * @returns {string} Padded string
 */
function pad(num, length = 2) {
  return String(num).padStart(length, '0');
}

/**
 * Gets day name (short)
 * @param {number} day - Day of week (0-6)
 * @returns {string} Day name
 */
function getDayNameShort(day) {
  const names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return names[day];
}

/**
 * Gets day name (full)
 * @param {number} day - Day of week (0-6)
 * @returns {string} Day name
 */
function getDayNameFull(day) {
  const names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return names[day];
}

/**
 * Gets month name (short)
 * @param {number} month - Month (0-11)
 * @returns {string} Month name
 */
function getMonthNameShort(month) {
  const names = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return names[month];
}

/**
 * Gets month name (full)
 * @param {number} month - Month (0-11)
 * @returns {string} Month name
 */
function getMonthNameFull(month) {
  const names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return names[month];
}

/**
 * Formats a date according to a pattern
 * @param {DateTime} dateTime - DateTime instance
 * @param {string} pattern - Format pattern
 * @param {Object} customTokens - Custom format tokens
 * @returns {string} Formatted date string
 */
function formatDate(dateTime, pattern, customTokens = {}) {
  const date = dateTime.toDate();
  const year = dateTime.year();
  const month = dateTime.month();
  const day = dateTime.date();
  const hour = dateTime.hour();
  const minute = dateTime.minute();
  const second = dateTime.second();
  const millisecond = dateTime.millisecond();
  const dayOfWeek = dateTime.day();

  let result = '';
  let i = 0;

  while (i < pattern.length) {
    const char = pattern[i];
    let count = 1;

    // Count consecutive identical characters
    while (i + count < pattern.length && pattern[i + count] === char) {
      count++;
    }

    switch (char) {
      case 'Y':
        if (count === 4) {
          result += pad(year, 4);
        } else if (count === 2) {
          result += pad(year % 100, 2);
        } else {
          result += String(year);
        }
        break;

      case 'M':
        if (count === 2) {
          result += pad(month + 1, 2);
        } else if (count === 3) {
          result += getMonthNameShort(month);
        } else if (count === 4) {
          result += getMonthNameFull(month);
        } else {
          result += String(month + 1);
        }
        break;

      case 'D':
        if (count === 2) {
          result += pad(day, 2);
        } else {
          result += String(day);
        }
        break;

      case 'H':
        if (count === 2) {
          result += pad(hour, 2);
        } else {
          result += String(hour);
        }
        break;

      case 'h':
        const hour12 = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
        if (count === 2) {
          result += pad(hour12, 2);
        } else {
          result += String(hour12);
        }
        break;

      case 'm':
        if (count === 2) {
          result += pad(minute, 2);
        } else {
          result += String(minute);
        }
        break;

      case 's':
        if (count === 2) {
          result += pad(second, 2);
        } else {
          result += String(second);
        }
        break;

      case 'a':
        result += hour < 12 ? 'am' : 'pm';
        break;

      case 'A':
        result += hour < 12 ? 'AM' : 'PM';
        break;

      case 'd':
        if (count === 3) {
          result += getDayNameShort(dayOfWeek);
        } else if (count === 4) {
          result += getDayNameFull(dayOfWeek);
        } else {
          result += String(dayOfWeek);
        }
        break;

      default:
        // Literal character
        result += char.repeat(count);
    }

    i += count;
  }

  return result;
}

/**
 * Plugin installation function
 * @param {Function} DateTime - DateTime class
 */
function install(DateTime) {
  /**
   * Formats the date according to a pattern
   * @param {string} pattern - Format pattern
   * @returns {string} Formatted date string
   * 
   * @example
   * _tx('2025-01-15').format('YYYY-MM-DD') // '2025-01-15'
   * _tx('2025-01-15').format('MMM D, YYYY') // 'Jan 15, 2025'
   * _tx('2025-01-15 14:30').format('YYYY-MM-DD HH:mm') // '2025-01-15 14:30'
   * 
   * Patterns:
   * - YYYY: 4-digit year
   * - YY: 2-digit year
   * - MMMM: Full month name
   * - MMM: Short month name
   * - MM: 2-digit month
   * - M: Month number
   * - DD: 2-digit day
   * - D: Day number
   * - dddd: Full day name
   * - ddd: Short day name
   * - HH: 24-hour format (2-digit)
   * - hh: 12-hour format (2-digit)
   * - mm: Minutes (2-digit)
   * - ss: Seconds (2-digit)
   * - A: AM/PM
   * - a: am/pm
   */
  DateTime.prototype.format = function(pattern) {
    // Resolve config with instance config
    const config = resolveConfig(this._config || {});
    
    // Use config outputFormat if pattern not provided
    const formatPattern = pattern || config.formatting?.outputFormat || 'YYYY-MM-DD';
    
    if (typeof formatPattern !== 'string') {
      throw new TypeError('format() expects a string pattern');
    }
    
    // Use custom tokens if available
    const customTokens = config.formatting?.tokens || {};
    
    return formatDate(this, formatPattern, customTokens);
  };
}

export default install;

