/**
 * Global Configuration
 * 
 * Manages global configuration for 24x7 library
 * Configuration resolution priority:
 * 1. Instance overrides
 * 2. Global config
 * 3. DEFAULT_CONFIG
 */

/**
 * Default configuration
 */
export const DEFAULT_CONFIG = {
  /* ================================
   * IMMUTABILITY (GLOBAL DEFAULT)
   * ================================ */
  immutable: true,          // Instances are immutable by default
  mutableFallback: false,   // Allow mutation only when explicitly enabled

  /* ================================
   * PARSING
   * ================================ */
  parsing: {
    inputFormats: [],       // Accepted input formats (priority order)
    strict: false,          // Reject invalid dates
    safe: true,             // Do not throw on invalid input
    overflow: 'reject',     // 'reject' | 'clamp'
    yearPivot: 50,          // Two-digit year pivot
    monthNames: null,       // Custom month names
    allowNative: true,      // Fallback to native Date parsing
    trimInput: true         // Trim input strings
  },

  /* ================================
   * FORMATTING
   * ================================ */
  formatting: {
    outputFormat: 'YYYY-MM-DD',

    tokens: {},             // Custom format tokens

    ordinal: n => {
      const v = n % 100;
      if (v >= 11 && v <= 13) return `${n}th`;
      switch (n % 10) {
        case 1: return `${n}st`;
        case 2: return `${n}nd`;
        case 3: return `${n}rd`;
        default: return `${n}th`;
      }
    },

    pad: {
      year: 4,
      month: 2,
      day: 2,
      hour: 2,
      minute: 2,
      second: 2
    },

    rules: {
      sameDay: 'HH:mm',
      sameYear: 'MMM D',
      default: 'YYYY-MM-DD'
    }
  },

  /* ================================
   * CALENDAR / BUSINESS LOGIC
   * ================================ */
  calendar: {
    weekends: [0, 6],       // Sunday, Saturday
    weekStart: 1,           // Monday
    holidays: [],           // ISO date strings

    businessHours: {
      start: '09:00',
      end: '17:00'
    },

    includeHolidaysInRanges: false
  },

  /* ================================
   * DATE MATH
   * ================================ */
  math: {
    clampMode: 'end',       // 'end' | 'strict' | 'overflow'
    diffRounding: 'floor'   // 'floor' | 'ceil' | 'round'
  },

  /* ================================
   * TIME / CLOCK CONTROL
   * ================================ */
  time: {
    timezone: 'UTC',        // 'UTC' | 'local' | IANA timezone string (e.g., 'America/New_York')
    precision: 'ms',        // 'ms' | 's'
    freeze: false,          // false | Date | ISO string
    dst: 'preserve',        // 'preserve' | 'shift' | 'error'
    startOfDay: '00:00'
  },

  /* ================================
   * DEBUGGING
   * ================================ */
  debug: {
    warnings: false,
    onWarn: null            // (message, context) => void
  },

  /* ================================
   * PERFORMANCE
   * ================================ */
  performance: {
    cacheFormats: true,
    fastParse: false
  },

  /* ================================
   * POLICY / GUARDS
   * ================================ */
  policy: {
    maxFuture: null,        // e.g. '2y'
    maxPast: null,
    forbidWeekends: false,
    forbidHolidays: false
  },

  /* ================================
   * INTERVALS / RANGES
   * ================================ */
  intervals: {
    inclusive: false,       // End-exclusive by default
    allowZeroDuration: false,
    splitRemainder: true,   // Keep leftover when splitting
    defaultSplitUnit: 'minute',

    overlap: {
      inclusive: false      // End === start is NOT overlap
    },

    businessOnly: false     // Ignore non-business time by default
  }
};

/**
 * Current configuration (mutable)
 */
let currentConfig = JSON.parse(JSON.stringify(DEFAULT_CONFIG));

/**
 * Deep merge helper
 */
function deepMerge(target, source) {
  const output = { ...target };
  if (isObject(target) && isObject(source)) {
    Object.keys(source).forEach(key => {
      if (isObject(source[key])) {
        if (!(key in target)) {
          Object.assign(output, { [key]: source[key] });
        } else {
          output[key] = deepMerge(target[key], source[key]);
        }
      } else {
        Object.assign(output, { [key]: source[key] });
      }
    });
  }
  return output;
}

function isObject(item) {
  return item && typeof item === 'object' && !Array.isArray(item);
}

/**
 * Gets the current configuration (deep clone)
 * @returns {Object} Current configuration object
 */
export function getConfig() {
  return JSON.parse(JSON.stringify(currentConfig));
}

/**
 * Sets configuration options (deep merge)
 * @param {Object} options - Configuration options to set
 * @returns {Object} Updated configuration
 */
export function setConfig(options = {}) {
  if (typeof options !== 'object' || options === null) {
    throw new TypeError('Config options must be an object');
  }

  // Deep merge with current config
  currentConfig = deepMerge(currentConfig, options);

  return getConfig();
}

/**
 * Resets configuration to defaults
 * @returns {Object} Default configuration
 */
export function resetConfig() {
  currentConfig = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
  return getConfig();
}

/**
 * Gets a specific config value using dot notation
 * @param {string} path - Config path (e.g., 'parsing.strict')
 * @returns {*} Config value
 */
export function getConfigValue(path) {
  const keys = path.split('.');
  let value = currentConfig;
  
  for (const key of keys) {
    if (value === null || value === undefined || typeof value !== 'object') {
      return undefined;
    }
    value = value[key];
  }
  
  return value;
}

/**
 * Resolves configuration with priority:
 * 1. Instance overrides
 * 2. Global config
 * 3. DEFAULT_CONFIG
 * @param {Object} instanceOverrides - Instance-specific overrides
 * @returns {Object} Resolved configuration
 */
export function resolveConfig(instanceOverrides = {}) {
  const global = getConfig();
  return deepMerge(deepMerge({}, DEFAULT_CONFIG), deepMerge(global, instanceOverrides));
}
