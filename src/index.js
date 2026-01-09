/**
 * 24x7 - A production-ready date/time library
 *
 * Inspired by dayjs but with unique features:
 * - First-class date ranges
 * - Business-aware date math
 * - Deterministic time control for testing
 */

import { createDateTime } from "./core/factory.js";
import { DateTime } from "./core/datetime.js";

// Import plugins
import rangePlugin from "./plugins/range.js";
import businessPlugin from "./plugins/business.js";
import formatPlugin from "./plugins/format.js";
import intervalPlugin, { mergeIntervals } from "./plugins/interval.js";
import timezonePlugin from "./plugins/timezone.js";

// Create the main factory function
const _tx = createDateTime;

// Attach static methods
_tx.extend = createDateTime.extend;
_tx.freeze = createDateTime.freeze;
_tx.unfreeze = createDateTime.unfreeze;
_tx.isFrozen = createDateTime.isFrozen;
_tx.config = createDateTime.config;
_tx.resetConfig = createDateTime.resetConfig;

// Install default plugins
_tx.extend(rangePlugin);
_tx.extend(businessPlugin);
_tx.extend(formatPlugin);
_tx.extend(intervalPlugin);
_tx.extend(timezonePlugin);

// Attach static methods from plugins to factory function
_tx.range = DateTime.range;
_tx.interval = DateTime.interval;
_tx.merge = mergeIntervals;

// Export the factory function as default
export default _tx;

// Named exports for advanced usage
export { DateTime };
export { DateRange } from "./plugins/range.js";
export { Interval } from "./plugins/interval.js";
export { freeze, unfreeze, isFrozen } from "./core/freeze.js";
