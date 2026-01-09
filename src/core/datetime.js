import { cloneDate } from "../utils/clone.js";
import { requireValidDate } from "../utils/validate.js";
import { resolveConfig } from "./config.js";

/**
 * Date Wrapper with Immutability Control
 *
 * This is the core class that wraps a Date object and provides
 * a chainable API. By default, all methods return new instances (immutable),
 * but can be set to mutate in place when explicitly enabled.
 */
export class DateTime {
    /**
     * Creates a new DateTime instance
     * @param {Date} date - The underlying Date object
     * @param {Object} config - Instance-specific configuration overrides
     */
    constructor(date, config = {}) {
        requireValidDate(date, "date");
        // Store a clone to prevent external mutation
        this._date = cloneDate(date);

        // Resolve configuration with priority: instance > global > default
        this._config = resolveConfig(config);

        // Instance immutability flag (can override global)
        this._immutable =
            config.immutable !== undefined
                ? config.immutable
                : this._config.immutable;
    }

    /**
     * Sets immutability mode for this instance
     * @param {boolean} immutable - Whether this instance should be immutable
     * @returns {DateTime} This instance (for chaining)
     */
    immutable(immutable = true) {
        this._immutable = immutable;
        return this;
    }

    /**
     * Checks if this instance is immutable
     * @returns {boolean} True if immutable
     */
    isImmutable() {
        return this._immutable;
    }

    /**
     * Creates a new instance or mutates this one based on immutability
     * @private
     * @param {Date} newDate - The new date value
     * @returns {DateTime} New instance or this instance
     */
    _createOrMutate(newDate) {
        if (this._immutable) {
            return new DateTime(newDate, this._config);
        } else {
            this._date = newDate;
            return this;
        }
    }

    /**
     * Gets the underlying Date object (cloned for safety)
     * @returns {Date} A clone of the internal date
     */
    toDate() {
        return cloneDate(this._date);
    }

    /**
     * Gets the timestamp (milliseconds since epoch)
     * @returns {number} Timestamp
     */
    valueOf() {
        return this._date.getTime();
    }

    /**
     * Gets the timestamp (for implicit conversion)
     * @returns {number} Timestamp
     */
    getTime() {
        return this._date.getTime();
    }

    /**
     * Returns ISO string representation
     * @returns {string} ISO date string
     */
    toISOString() {
        return this._date.toISOString();
    }

    /**
     * Returns a new DateTime with added milliseconds (or mutates if not immutable)
     * @param {number} ms - Milliseconds to add
     * @returns {DateTime} New DateTime instance or this instance
     */
    add(ms) {
        if (typeof ms !== "number") {
            throw new TypeError("add() expects a number (milliseconds)");
        }
        const newDate = new Date(this._date.getTime() + ms);
        return this._createOrMutate(newDate);
    }

    /**
     * Returns a new DateTime with subtracted milliseconds (or mutates if not immutable)
     * @param {number} ms - Milliseconds to subtract
     * @returns {DateTime} New DateTime instance or this instance
     */
    subtract(ms) {
        if (typeof ms !== "number") {
            throw new TypeError("subtract() expects a number (milliseconds)");
        }
        return this.add(-ms);
    }

    /**
     * Returns a new DateTime with added years (or mutates if not immutable)
     * @param {number} years - Years to add
     * @returns {DateTime} New DateTime instance or this instance
     */
    addYears(years) {
        if (typeof years !== "number") {
            throw new TypeError("addYears() expects a number");
        }
        const newDate = new Date(this._date);
        newDate.setFullYear(newDate.getFullYear() + years);
        return this._createOrMutate(newDate);
    }

    /**
     * Returns a new DateTime with added months (or mutates if not immutable)
     * @param {number} months - Months to add
     * @returns {DateTime} New DateTime instance or this instance
     */
    addMonths(months) {
        if (typeof months !== "number") {
            throw new TypeError("addMonths() expects a number");
        }
        const newDate = new Date(this._date);
        newDate.setMonth(newDate.getMonth() + months);
        return this._createOrMutate(newDate);
    }

    /**
     * Returns a new DateTime with added days (or mutates if not immutable)
     * @param {number} days - Days to add
     * @returns {DateTime} New DateTime instance or this instance
     */
    addDays(days) {
        if (typeof days !== "number") {
            throw new TypeError("addDays() expects a number");
        }
        return this.add(days * 24 * 60 * 60 * 1000);
    }

    /**
     * Returns a new DateTime with added hours (or mutates if not immutable)
     * @param {number} hours - Hours to add
     * @returns {DateTime} New DateTime instance or this instance
     */
    addHours(hours) {
        if (typeof hours !== "number") {
            throw new TypeError("addHours() expects a number");
        }
        return this.add(hours * 60 * 60 * 1000);
    }

    /**
     * Returns a new DateTime with added minutes (or mutates if not immutable)
     * @param {number} minutes - Minutes to add
     * @returns {DateTime} New DateTime instance or this instance
     */
    addMinutes(minutes) {
        if (typeof minutes !== "number") {
            throw new TypeError("addMinutes() expects a number");
        }
        return this.add(minutes * 60 * 1000);
    }

    /**
     * Returns a new DateTime with added seconds (or mutates if not immutable)
     * @param {number} seconds - Seconds to add
     * @returns {DateTime} New DateTime instance or this instance
     */
    addSeconds(seconds) {
        if (typeof seconds !== "number") {
            throw new TypeError("addSeconds() expects a number");
        }
        return this.add(seconds * 1000);
    }

    /**
     * Returns a new DateTime with subtracted years (or mutates if not immutable)
     * @param {number} years - Years to subtract
     * @returns {DateTime} New DateTime instance or this instance
     */
    subtractYears(years) {
        if (typeof years !== "number") {
            throw new TypeError("subtractYears() expects a number");
        }
        return this.addYears(-years);
    }

    /**
     * Returns a new DateTime with subtracted months (or mutates if not immutable)
     * @param {number} months - Months to subtract
     * @returns {DateTime} New DateTime instance or this instance
     */
    subtractMonths(months) {
        if (typeof months !== "number") {
            throw new TypeError("subtractMonths() expects a number");
        }
        return this.addMonths(-months);
    }

    /**
     * Returns a new DateTime with subtracted days (or mutates if not immutable)
     * @param {number} days - Days to subtract
     * @returns {DateTime} New DateTime instance or this instance
     */
    subtractDays(days) {
        if (typeof days !== "number") {
            throw new TypeError("subtractDays() expects a number");
        }
        return this.addDays(-days);
    }

    /**
     * Returns a new DateTime with subtracted hours (or mutates if not immutable)
     * @param {number} hours - Hours to subtract
     * @returns {DateTime} New DateTime instance or this instance
     */
    subtractHours(hours) {
        if (typeof hours !== "number") {
            throw new TypeError("subtractHours() expects a number");
        }
        return this.addHours(-hours);
    }

    /**
     * Returns a new DateTime with subtracted minutes (or mutates if not immutable)
     * @param {number} minutes - Minutes to subtract
     * @returns {DateTime} New DateTime instance or this instance
     */
    subtractMinutes(minutes) {
        if (typeof minutes !== "number") {
            throw new TypeError("subtractMinutes() expects a number");
        }
        return this.addMinutes(-minutes);
    }

    /**
     * Returns a new DateTime with subtracted seconds (or mutates if not immutable)
     * @param {number} seconds - Seconds to subtract
     * @returns {DateTime} New DateTime instance or this instance
     */
    subtractSeconds(seconds) {
        if (typeof seconds !== "number") {
            throw new TypeError("subtractSeconds() expects a number");
        }
        return this.addSeconds(-seconds);
    }

    /**
     * Checks if this date is before another date
     * @param {DateTime|Date|string|number} other - Date to compare
     * @returns {boolean} True if this date is before other
     */
    isBefore(other) {
        const otherTime = this._normalizeComparison(other);
        return this._date.getTime() < otherTime;
    }

    /**
     * Checks if this date is after another date
     * @param {DateTime|Date|string|number} other - Date to compare
     * @returns {boolean} True if this date is after other
     */
    isAfter(other) {
        const otherTime = this._normalizeComparison(other);
        return this._date.getTime() > otherTime;
    }

    /**
     * Checks if this date is the same as another date
     * @param {DateTime|Date|string|number} other - Date to compare
     * @returns {boolean} True if dates are equal
     */
    isSame(other) {
        const otherTime = this._normalizeComparison(other);
        return this._date.getTime() === otherTime;
    }

    /**
     * Checks if this date is between two dates (inclusive)
     * @param {DateTime|Date|string|number} start - Start date
     * @param {DateTime|Date|string|number} end - End date
     * @returns {boolean} True if this date is between start and end
     */
    isBetween(start, end) {
        const startTime = this._normalizeComparison(start);
        const endTime = this._normalizeComparison(end);
        const thisTime = this._date.getTime();
        return thisTime >= startTime && thisTime <= endTime;
    }

    /**
     * Normalizes a comparison value to a timestamp
     * @private
     * @param {DateTime|Date|string|number} value - Value to normalize
     * @returns {number} Timestamp
     */
    _normalizeComparison(value) {
        if (value instanceof DateTime) {
            return value.getTime();
        }
        if (value instanceof Date) {
            return value.getTime();
        }
        const date = new Date(value);
        if (isNaN(date.getTime())) {
            throw new TypeError(`Cannot compare with invalid date: ${value}`);
        }
        return date.getTime();
    }

    /**
     * Gets the year
     * @returns {number} Year
     */
    year() {
        return this._date.getFullYear();
    }

    /**
     * Gets the month (0-11)
     * @returns {number} Month
     */
    month() {
        return this._date.getMonth();
    }

    /**
     * Gets the day of month (1-31)
     * @returns {number} Day of month
     */
    date() {
        return this._date.getDate();
    }

    /**
     * Gets the day of week (0-6, 0 = Sunday)
     * @returns {number} Day of week
     */
    day() {
        return this._date.getDay();
    }

    /**
     * Gets the hour (0-23)
     * @returns {number} Hour
     */
    hour() {
        return this._date.getHours();
    }

    /**
     * Gets the minute (0-59)
     * @returns {number} Minute
     */
    minute() {
        return this._date.getMinutes();
    }

    /**
     * Gets the second (0-59)
     * @returns {number} Second
     */
    second() {
        return this._date.getSeconds();
    }

    /**
     * Gets the millisecond (0-999)
     * @returns {number} Millisecond
     */
    millisecond() {
        return this._date.getMilliseconds();
    }

    /**
     * Returns a new DateTime set to start of day (or mutates if not immutable)
     * @returns {DateTime} New DateTime instance or this instance
     */
    startOfDay() {
        const newDate = new Date(this._date);
        newDate.setHours(0, 0, 0, 0);
        return this._createOrMutate(newDate);
    }

    /**
     * Returns a new DateTime set to end of day (or mutates if not immutable)
     * @returns {DateTime} New DateTime instance or this instance
     */
    endOfDay() {
        const newDate = new Date(this._date);
        newDate.setHours(23, 59, 59, 999);
        return this._createOrMutate(newDate);
    }

    /**
     * Returns a new DateTime set to start of month (or mutates if not immutable)
     * @returns {DateTime} New DateTime instance or this instance
     */
    startOfMonth() {
        const newDate = new Date(this._date);
        newDate.setDate(1);
        newDate.setHours(0, 0, 0, 0);
        return this._createOrMutate(newDate);
    }

    /**
     * Returns a new DateTime set to end of month (or mutates if not immutable)
     * @returns {DateTime} New DateTime instance or this instance
     */
    endOfMonth() {
        const newDate = new Date(this._date);
        newDate.setMonth(newDate.getMonth() + 1, 0);
        newDate.setHours(23, 59, 59, 999);
        return this._createOrMutate(newDate);
    }

    /**
     * Returns a new DateTime set to start of year (or mutates if not immutable)
     * @returns {DateTime} New DateTime instance or this instance
     */
    startOfYear() {
        const newDate = new Date(this._date);
        newDate.setMonth(0, 1);
        newDate.setHours(0, 0, 0, 0);
        return this._createOrMutate(newDate);
    }

    /**
     * Returns a new DateTime set to end of year (or mutates if not immutable)
     * @returns {DateTime} New DateTime instance or this instance
     */
    endOfYear() {
        const newDate = new Date(this._date);
        newDate.setMonth(11, 31);
        newDate.setHours(23, 59, 59, 999);
        return this._createOrMutate(newDate);
    }
}
