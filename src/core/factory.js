import { DateTime } from './datetime.js';
import { parseDate } from '../utils/parse.js';
import { now, freeze, unfreeze, isFrozen } from './freeze.js';
import { extend } from './extend.js';
import { setConfig, getConfig, resetConfig, resolveConfig } from './config.js';

/**
 * Main Factory Function
 * 
 * Creates DateTime instances. This is the primary entry point.
 * 
 * @param {Date|string|number|undefined} input - Input to parse into a date
 * @param {string|Object} formatOrConfig - Optional format string or config object
 * @returns {DateTime} A new DateTime instance
 * 
 * @example
 * _tx() // current time
 * _tx('2025-01-01') // ISO format (default)
 * _tx('2025-01-15T09:00:45.000Z') // ISO with time
 * _tx('23/01/2025 05_30 pm', 'DD/MM/YYYY HH_mm a') // custom format
 * _tx(new Date())
 * _tx(1234567890)
 * _tx('2025-01-15', { immutable: false }) // with config
 */
export function createDateTime(input, formatOrConfig) {
  // Resolve configuration
  const config = typeof formatOrConfig === 'object' && formatOrConfig !== null
    ? resolveConfig(formatOrConfig)
    : resolveConfig({});
  
  // If input is undefined, use current time (respecting freeze)
  if (input === undefined) {
    return new DateTime(now(), config);
  }

  // Determine format: explicit format string, or from config
  let parseFormat = null;
  if (typeof formatOrConfig === 'string') {
    parseFormat = formatOrConfig;
  } else if (typeof input === 'string') {
    // Use config inputFormats or outputFormat
    const inputFormats = config.parsing?.inputFormats || [];
    parseFormat = inputFormats.length > 0 ? inputFormats[0] : null;
  }
  
  // Parse the input into a Date (with optional format and config)
  const date = parseDate(input, parseFormat, config.parsing);
  return new DateTime(date, config);
}

/**
 * Static methods attached to the factory function
 */
createDateTime.extend = function(plugin, method) {
  extend(DateTime, plugin, method);
};

// Export freeze/unfreeze methods for convenience
createDateTime.freeze = freeze;
createDateTime.unfreeze = unfreeze;
createDateTime.isFrozen = isFrozen;

// Configuration methods
createDateTime.config = function(options) {
  if (arguments.length === 0) {
    return getConfig();
  }
  
  const result = setConfig(options);
  
  // Handle time.freeze config - sync with freeze system
  if (options.time?.freeze !== undefined) {
    const freezeValue = options.time.freeze;
    if (freezeValue && freezeValue !== false) {
      // Freeze to specified time or current time
      if (typeof freezeValue === 'string' || freezeValue instanceof Date) {
        freeze(freezeValue);
      } else if (!isFrozen()) {
        freeze();
      }
    } else {
      // Unfreeze
      if (isFrozen()) {
        unfreeze();
      }
    }
  }
  
  return result;
};

createDateTime.resetConfig = resetConfig;

