import { isValidDate } from './validate.js';

/**
 * Parses various input types into a Date object
 * @param {Date|string|number|undefined} input - Input to parse
 * @param {string} format - Optional format string (e.g., 'DD/MM/YYYY HH_mm a')
 * @param {Object} parsingConfig - Optional parsing configuration
 * @returns {Date} A Date object
 * @throws {TypeError} If input cannot be parsed (unless safe mode)
 */
export function parseDate(input, format, parsingConfig = {}) {
  // If already a Date, validate and return a new instance
  if (input instanceof Date) {
    if (!isValidDate(input)) {
      throw new TypeError('Invalid Date object provided');
    }
    return new Date(input.getTime());
  }

  // If undefined or null, use current time (unless frozen)
  if (input === undefined || input === null) {
    return new Date();
  }

  // If number, parse as timestamp
  if (typeof input === 'number') {
    const date = new Date(input);
    if (!isValidDate(date)) {
      throw new TypeError(`Cannot parse date from: ${input}`);
    }
    return date;
  }

  // If string with format, use format parser
  if (typeof input === 'string') {
    // Trim input if configured
    const trimmedInput = parsingConfig.trimInput !== false ? input.trim() : input;
    
    if (format) {
      return parseFormattedDate(trimmedInput, format, parsingConfig);
    }
    
    // Try configured inputFormats first
    if (parsingConfig.inputFormats && parsingConfig.inputFormats.length > 0) {
      for (const fmt of parsingConfig.inputFormats) {
        try {
          return parseFormattedDate(trimmedInput, fmt, parsingConfig);
        } catch {
          // Try next format
          continue;
        }
      }
    }
    
    // Try ISO format (default)
    if (isISOFormat(trimmedInput)) {
      return parseISODateTime(trimmedInput, parsingConfig);
    }
    
    // Fall back to native Date parsing if allowed
    if (parsingConfig.allowNative !== false) {
      const date = new Date(trimmedInput);
      if (isValidDate(date)) {
        return date;
      }
    }
    
    // Handle based on safe mode
    if (parsingConfig.safe !== false) {
      // In safe mode, return current date instead of throwing
      return new Date();
    }
    
    throw new TypeError(`Cannot parse date from: ${input}`);
  }

  throw new TypeError(`Cannot parse date from type: ${typeof input}`);
}

/**
 * Checks if a string matches ISO format patterns
 * @param {string} str - String to check
 * @returns {boolean} True if matches ISO format
 */
function isISOFormat(str) {
  // YYYY-MM-DD or YYYY-MM-DDTHH:mm:ss or YYYY-MM-DDTHH:mm:ss.fffZ
  return /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d{3})?)?(Z)?)?$/.test(str);
}

/**
 * Parses ISO date-time string (YYYY-MM-DD or YYYY-MM-DDTHH:mm:ss.fffZ)
 * @param {string} dateString - ISO date-time string
 * @param {Object} parsingConfig - Parsing configuration
 * @returns {Date} A Date object
 */
function parseISODateTime(dateString, parsingConfig = {}) {
  // Try native Date parsing first (handles most ISO formats)
  const date = new Date(dateString);
  if (isValidDate(date)) {
    return date;
  }

  // Fallback: parse YYYY-MM-DD format
  const match = dateString.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (match) {
    const [, year, month, day] = match;
    const parsed = new Date(Date.UTC(
      parseInt(year, 10),
      parseInt(month, 10) - 1,
      parseInt(day, 10)
    ));
    if (isValidDate(parsed)) {
      return parsed;
    }
  }

  throw new TypeError(`Cannot parse ISO date: ${dateString}`);
}

/**
 * Parses a date string in YYYY-MM-DD format
 * @param {string} dateString - Date string in YYYY-MM-DD format
 * @returns {Date} A Date object at midnight UTC
 */
export function parseISODate(dateString) {
  if (typeof dateString !== 'string') {
    throw new TypeError('Expected a string in YYYY-MM-DD format');
  }

  const match = dateString.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) {
    throw new TypeError(`Invalid date format: ${dateString}. Expected YYYY-MM-DD`);
  }

  const [, year, month, day] = match;
  const date = new Date(Date.UTC(
    parseInt(year, 10),
    parseInt(month, 10) - 1,
    parseInt(day, 10)
  ));

  if (!isValidDate(date)) {
    throw new TypeError(`Invalid date: ${dateString}`);
  }

  return date;
}

/**
 * Parses a formatted date string according to a format pattern
 * @param {string} dateString - Date string to parse
 * @param {string} format - Format pattern (e.g., 'DD/MM/YYYY HH_mm a')
 * @param {Object} parsingConfig - Parsing configuration
 * @returns {Date} A Date object
 * @throws {TypeError} If parsing fails
 */
function parseFormattedDate(dateString, format, parsingConfig = {}) {
  if (typeof dateString !== 'string' || typeof format !== 'string') {
    throw new TypeError('Both dateString and format must be strings');
  }

  // Tokenize format - match longer patterns first
  const tokens = [];
  let i = 0;
  while (i < format.length) {
    if (format.substr(i, 4) === 'YYYY') {
      tokens.push({ type: 'YYYY', pattern: /(\d{4})/ });
      i += 4;
    } else if (format.substr(i, 2) === 'DD') {
      tokens.push({ type: 'DD', pattern: /(\d{2})/ });
      i += 2;
    } else if (format.substr(i, 2) === 'MM') {
      tokens.push({ type: 'MM', pattern: /(\d{2})/ });
      i += 2;
    } else if (format.substr(i, 2) === 'HH') {
      tokens.push({ type: 'HH', pattern: /(\d{2})/ });
      i += 2;
    } else if (format.substr(i, 2) === 'hh') {
      tokens.push({ type: 'hh', pattern: /(\d{2})/ });
      i += 2;
    } else if (format.substr(i, 2) === 'mm') {
      tokens.push({ type: 'mm', pattern: /(\d{2})/ });
      i += 2;
    } else if (format.substr(i, 2) === 'ss') {
      tokens.push({ type: 'ss', pattern: /(\d{2})/ });
      i += 2;
    } else if (format.substr(i, 2) === 'YY') {
      tokens.push({ type: 'YY', pattern: /(\d{2})/ });
      i += 2;
    } else if (format[i] === 'D') {
      tokens.push({ type: 'D', pattern: /(\d{1,2})/ });
      i += 1;
    } else if (format[i] === 'M') {
      tokens.push({ type: 'M', pattern: /(\d{1,2})/ });
      i += 1;
    } else if (format[i] === 'H') {
      tokens.push({ type: 'H', pattern: /(\d{1,2})/ });
      i += 1;
    } else if (format[i] === 'h') {
      tokens.push({ type: 'h', pattern: /(\d{1,2})/ });
      i += 1;
    } else if (format[i] === 'm') {
      tokens.push({ type: 'm', pattern: /(\d{1,2})/ });
      i += 1;
    } else if (format[i] === 's') {
      tokens.push({ type: 's', pattern: /(\d{1,2})/ });
      i += 1;
    } else if (format[i] === 'a' || format[i] === 'A') {
      tokens.push({ type: format[i], pattern: /(am|pm)/i });
      i += 1;
    } else {
      // Literal character - escape for regex
      const char = format[i];
      const escaped = /[.*+?^${}|[\]\\]/.test(char) ? '\\' + char : char;
      tokens.push({ type: 'literal', pattern: escaped });
      i += 1;
    }
  }

  // Build regex and parse
  let regexStr = '^';
  for (const token of tokens) {
    if (token.type === 'literal') {
      // For literals, pattern is already an escaped string
      regexStr += token.pattern;
    } else {
      regexStr += token.pattern.source;
    }
  }
  regexStr += '$';

  const regex = new RegExp(regexStr, 'i');
  const match = dateString.match(regex);

  if (!match) {
    throw new TypeError(`Date string "${dateString}" does not match format "${format}"`);
  }

  // Extract values
  let year = new Date().getFullYear();
  let month = 0;
  let day = 1;
  let hour = 0;
  let minute = 0;
  let second = 0;
  let isPM = false;

  let matchIndex = 1;
  for (const token of tokens) {
    if (token.type === 'literal') {
      // Skip literal characters in match
      continue;
    }

    const value = match[matchIndex++];
    if (!value) continue;

    switch (token.type) {
      case 'YYYY':
        year = parseInt(value, 10);
        break;
      case 'YY':
        const yy = parseInt(value, 10);
        year = yy < 50 ? 2000 + yy : 1900 + yy;
        break;
      case 'MM':
      case 'M':
        month = parseInt(value, 10) - 1;
        break;
      case 'DD':
      case 'D':
        day = parseInt(value, 10);
        break;
      case 'HH':
      case 'H':
        hour = parseInt(value, 10);
        break;
      case 'hh':
      case 'h':
        hour = parseInt(value, 10);
        break;
      case 'mm':
      case 'm':
        minute = parseInt(value, 10);
        break;
      case 'ss':
      case 's':
        second = parseInt(value, 10);
        break;
      case 'a':
      case 'A':
        isPM = value.toLowerCase() === 'pm';
        break;
    }
  }

  // Handle 12-hour format
  if (format.includes('h') || format.includes('hh')) {
    if (isPM && hour !== 12) {
      hour += 12;
    } else if (!isPM && hour === 12) {
      hour = 0;
    }
  }

  // Validate ranges
  if (month < 0 || month > 11) {
    throw new TypeError(`Invalid month: ${month + 1}`);
  }
  if (day < 1 || day > 31) {
    throw new TypeError(`Invalid day: ${day}`);
  }
  if (hour < 0 || hour > 23) {
    throw new TypeError(`Invalid hour: ${hour}`);
  }
  if (minute < 0 || minute > 59) {
    throw new TypeError(`Invalid minute: ${minute}`);
  }
  if (second < 0 || second > 59) {
    throw new TypeError(`Invalid second: ${second}`);
  }

  const date = new Date(year, month, day, hour, minute, second);

  if (!isValidDate(date)) {
    throw new TypeError(`Invalid date: ${dateString} with format ${format}`);
  }

  return date;
}

