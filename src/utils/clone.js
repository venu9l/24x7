/**
 * Creates a deep clone of a Date object
 * @param {Date} date - The date to clone
 * @returns {Date} A new Date instance with the same timestamp
 */
export function cloneDate(date) {
  if (!(date instanceof Date)) {
    throw new TypeError('Expected a Date object');
  }
  return new Date(date.getTime());
}

/**
 * Creates a shallow clone of an object
 * @param {Object} obj - The object to clone
 * @returns {Object} A new object with the same properties
 */
export function cloneObject(obj) {
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }
  return { ...obj };
}

