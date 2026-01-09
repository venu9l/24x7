/**
 * Deterministic Time Control for Testing
 * 
 * Allows freezing the current time to a specific value.
 * This is essential for writing predictable tests.
 * 
 * No global side effects - each instance can have its own frozen time.
 */

let frozenTime = null;

/**
 * Freezes the current time to a specific date
 * @param {Date|string|number} time - The time to freeze to
 * @returns {void}
 */
export function freeze(time) {
  if (time === undefined || time === null) {
    frozenTime = new Date();
  } else if (time instanceof Date) {
    frozenTime = new Date(time.getTime());
  } else {
    frozenTime = new Date(time);
  }

  if (isNaN(frozenTime.getTime())) {
    throw new TypeError('Invalid date provided to freeze()');
  }
}

/**
 * Unfreezes the time, returning to normal Date behavior
 * @returns {void}
 */
export function unfreeze() {
  frozenTime = null;
}

/**
 * Gets the current time, respecting frozen time if set
 * @returns {Date} Current time or frozen time
 */
export function now() {
  return frozenTime ? new Date(frozenTime.getTime()) : new Date();
}

/**
 * Checks if time is currently frozen
 * @returns {boolean} True if time is frozen
 */
export function isFrozen() {
  return frozenTime !== null;
}

/**
 * Gets the frozen time value (for testing/debugging)
 * @returns {Date|null} The frozen time or null
 */
export function getFrozenTime() {
  return frozenTime ? new Date(frozenTime.getTime()) : null;
}

