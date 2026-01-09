/**
 * Validates that a value is a valid Date object
 * @param {*} value - The value to validate
 * @returns {boolean} True if value is a valid Date
 */
export function isValidDate(value) {
  return value instanceof Date && !isNaN(value.getTime());
}

/**
 * Validates a date and throws if invalid
 * @param {Date} date - The date to validate
 * @param {string} name - Name of the parameter for error messages
 * @throws {TypeError} If date is invalid
 */
export function requireValidDate(date, name = 'date') {
  if (!isValidDate(date)) {
    throw new TypeError(`${name} must be a valid Date object`);
  }
}

/**
 * Validates that a value is a string or number
 * @param {*} value - The value to validate
 * @returns {boolean} True if value is a string or number
 */
export function isStringOrNumber(value) {
  return typeof value === 'string' || typeof value === 'number';
}

