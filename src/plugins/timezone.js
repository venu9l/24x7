import { DateTime } from "../core/datetime.js";
import { resolveConfig } from "../core/config.js";

/**
 * Timezone Plugin
 *
 * Provides timezone support for DateTime instances
 */

/**
 * Gets the timezone offset in minutes for a given timezone at a specific date
 * @param {string} timezone - IANA timezone string or 'UTC' or 'local'
 * @param {Date} date - Date to get offset for
 * @returns {number} Offset in minutes (positive = behind UTC, negative = ahead of UTC)
 */
function getTimezoneOffset(timezone, date = new Date()) {
    if (timezone === "UTC") {
        return 0;
    }

    if (timezone === "local") {
        return date.getTimezoneOffset();
    }

    // For IANA timezones, use Intl API to get offset
    try {
        // Method 1: Try using formatToParts with longOffset (most reliable)
        try {
            const formatter = new Intl.DateTimeFormat("en", {
                timeZone: timezone,
                timeZoneName: "longOffset"
            });

            const parts = formatter.formatToParts(date);
            const offsetPart = parts.find(
                (part) => part.type === "timeZoneName"
            );

            if (offsetPart && offsetPart.value) {
                // Parse offset string like "GMT+5:30" or "GMT-8:00"
                const offsetStr = offsetPart.value.replace("GMT", "").trim();
                if (
                    offsetStr &&
                    (offsetStr.startsWith("+") || offsetStr.startsWith("-"))
                ) {
                    const sign = offsetStr[0] === "+" ? 1 : -1;
                    const timePart = offsetStr.slice(1);
                    const [hours = 0, minutes = 0] = timePart
                        .split(":")
                        .map(Number);
                    const totalMinutes =
                        sign * (Math.abs(hours) * 60 + minutes);
                    // Invert to match getTimezoneOffset convention (negative = ahead of UTC)
                    return -totalMinutes;
                }
            }
        } catch (e) {
            // Fall through to alternative method
        }

        // Method 2: Calculate offset by comparing UTC and timezone representations

        // Get the date components in the target timezone
        const tzFormatter = new Intl.DateTimeFormat("en", {
            timeZone: timezone,
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false
        });

        const utcFormatter = new Intl.DateTimeFormat("en", {
            timeZone: "UTC",
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false
        });

        const tzParts = tzFormatter.formatToParts(date);
        const utcParts = utcFormatter.formatToParts(date);

        const getValue = (parts, type) => {
            const part = parts.find((p) => p.type === type);
            return part ? parseInt(part.value, 10) : 0;
        };

        const tzYear = getValue(tzParts, "year");
        const tzMonth = getValue(tzParts, "month") - 1; // 0-indexed
        const tzDay = getValue(tzParts, "day");
        const tzHour = getValue(tzParts, "hour");
        const tzMinute = getValue(tzParts, "minute");
        const tzSecond = getValue(tzParts, "second");

        const utcYear = getValue(utcParts, "year");
        const utcMonth = getValue(utcParts, "month") - 1;
        const utcDay = getValue(utcParts, "day");
        const utcHour = getValue(utcParts, "hour");
        const utcMinute = getValue(utcParts, "minute");
        const utcSecond = getValue(utcParts, "second");

        // Create Date objects representing the same calendar date/time in each timezone
        const tzDate = new Date(
            Date.UTC(tzYear, tzMonth, tzDay, tzHour, tzMinute, tzSecond)
        );
        const utcDate = new Date(
            Date.UTC(utcYear, utcMonth, utcDay, utcHour, utcMinute, utcSecond)
        );

        // Calculate offset in minutes
        const offsetMs = tzDate.getTime() - utcDate.getTime();
        const offsetMinutes = offsetMs / (1000 * 60);

        // Invert to match getTimezoneOffset convention (negative = ahead of UTC, positive = behind UTC)
        return -offsetMinutes;
    } catch (error) {
        throw new TypeError(`Invalid timezone: ${timezone}. ${error.message}`);
    }
}

/**
 * Plugin installation function
 * @param {Function} DateTime - DateTime class
 */
function install(DateTime) {
    /**
     * Gets or sets the timezone of this DateTime instance
     * @param {string} [newTimezone] - Optional new timezone to set
     * @returns {string|DateTime} Timezone string if getting, DateTime instance if setting
     */
    DateTime.prototype.tz = function (newTimezone) {
        // If called with argument, set timezone (return DateTime for chaining)
        if (arguments.length > 0) {
            return this.toTimezone(newTimezone);
        }

        // Otherwise, get timezone
        const config = resolveConfig(this._config || {});
        return config.time?.timezone || "UTC";
    };

    /**
     * Alias for tz() - kept for backward compatibility
     * @param {string} [newTimezone] - Optional new timezone to set
     * @returns {string|DateTime} Timezone string if getting, DateTime instance if setting
     */
    DateTime.prototype.timezone = function (newTimezone) {
        return this.tz(newTimezone);
    };

    /**
     * Converts this DateTime to a different timezone
     * Preserves the moment in time (UTC timestamp) but changes timezone interpretation
     * @param {string} targetTimezone - Target timezone ('UTC', 'local', or IANA timezone)
     * @returns {DateTime} New DateTime instance in target timezone
     */
    DateTime.prototype.toTimezone = function (targetTimezone) {
        if (typeof targetTimezone !== "string") {
            throw new TypeError("toTimezone() expects a string");
        }

        const currentTimezone = this.tz();

        // If already in target timezone, return clone
        if (currentTimezone === targetTimezone) {
            return this._isMutable
                ? this
                : new DateTime(new Date(this._date), this._config);
        }

        // JavaScript Date objects are always stored as UTC internally
        // We just need to update the timezone config
        // The Date object itself represents the same moment in time

        // Create new DateTime with updated config
        const newConfig = { ...this._config };
        if (!newConfig.time) {
            newConfig.time = {};
        }
        newConfig.time.timezone = targetTimezone;

        // Return new instance with same Date but different timezone config
        return new DateTime(new Date(this._date), newConfig);
    };

    /**
     * Converts this DateTime to UTC
     * @returns {DateTime} New DateTime instance in UTC
     */
    DateTime.prototype.toUTC = function () {
        return this.toTimezone("UTC");
    };

    /**
     * Converts this DateTime to local timezone
     * @returns {DateTime} New DateTime instance in local timezone
     */
    DateTime.prototype.toLocal = function () {
        return this.toTimezone("local");
    };

    /**
     * Gets the timezone offset in minutes
     * @returns {number} Offset in minutes
     */
    DateTime.prototype.timezoneOffset = function () {
        const timezone = this.tz();
        return getTimezoneOffset(timezone, this._date);
    };

    /**
     * Gets the timezone offset as a string (e.g., '+05:30', '-08:00')
     * @returns {string} Offset string
     */
    DateTime.prototype.timezoneOffsetString = function () {
        const offset = this.timezoneOffset();
        // getTimezoneOffset convention: negative = ahead of UTC, positive = behind UTC
        // ISO 8601 convention: positive = ahead of UTC, negative = behind UTC
        // So we need to invert the sign for the string representation
        const isoOffset = -offset;
        const sign = isoOffset >= 0 ? "+" : "-";
        const absOffset = Math.abs(isoOffset);
        const hours = Math.floor(absOffset / 60);
        const minutes = absOffset % 60;
        return `${sign}${String(hours).padStart(2, "0")}:${String(
            minutes
        ).padStart(2, "0")}`;
    };

    /**
     * Checks if this DateTime is in UTC
     * @returns {boolean} True if in UTC
     */
    DateTime.prototype.isUTC = function () {
        return this.tz() === "UTC";
    };

    /**
     * Checks if this DateTime is in local timezone
     * @returns {boolean} True if in local timezone
     */
    DateTime.prototype.isLocal = function () {
        return this.tz() === "local";
    };

    /**
     * Gets the IANA timezone name (if applicable)
     * @returns {string|null} IANA timezone name or null
     */
    DateTime.prototype.ianaTimezone = function () {
        const tz = this.tz();
        if (tz === "UTC" || tz === "local") {
            return null;
        }
        return tz;
    };

    /**
     * Gets date components adjusted for the current timezone
     * @private
     */
    DateTime.prototype._getTimezoneAdjustedDate = function () {
        const timezone = this.tz();
        const date = this._date;

        if (timezone === "UTC") {
            // Return UTC components
            return {
                year: date.getUTCFullYear(),
                month: date.getUTCMonth(),
                date: date.getUTCDate(),
                day: date.getUTCDay(),
                hour: date.getUTCHours(),
                minute: date.getUTCMinutes(),
                second: date.getUTCSeconds(),
                millisecond: date.getUTCMilliseconds()
            };
        }

        if (timezone === "local") {
            // Return local components (default behavior)
            return {
                year: date.getFullYear(),
                month: date.getMonth(),
                date: date.getDate(),
                day: date.getDay(),
                hour: date.getHours(),
                minute: date.getMinutes(),
                second: date.getSeconds(),
                millisecond: date.getMilliseconds()
            };
        }

        // For IANA timezones, use Intl API to get components
        try {
            const formatter = new Intl.DateTimeFormat("en", {
                timeZone: timezone,
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: false,
                weekday: "short"
            });

            const parts = formatter.formatToParts(date);
            const getValue = (type) => {
                const part = parts.find((p) => p.type === type);
                return part ? parseInt(part.value, 10) : 0;
            };

            const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
            const weekdayPart = parts.find((p) => p.type === "weekday");
            const weekday = weekdayPart ? weekdayPart.value : null;
            let day = 0;
            if (weekday) {
                const dayIndex = dayNames.indexOf(weekday);
                if (dayIndex !== -1) {
                    day = dayIndex;
                } else {
                    // Fallback: calculate from date
                    const tempDate = new Date(
                        Date.UTC(
                            getValue("year"),
                            getValue("month") - 1,
                            getValue("day"),
                            getValue("hour"),
                            getValue("minute"),
                            getValue("second")
                        )
                    );
                    day = tempDate.getUTCDay();
                }
            }

            return {
                year: getValue("year"),
                month: getValue("month") - 1, // 0-indexed
                date: getValue("day"),
                day: day,
                hour: getValue("hour"),
                minute: getValue("minute"),
                second: getValue("second"),
                millisecond: date.getUTCMilliseconds() // Intl doesn't provide milliseconds, use UTC
            };
        } catch (error) {
            // Fallback to UTC if timezone is invalid
            return {
                year: date.getUTCFullYear(),
                month: date.getUTCMonth(),
                date: date.getUTCDate(),
                day: date.getUTCDay(),
                hour: date.getUTCHours(),
                minute: date.getUTCMinutes(),
                second: date.getUTCSeconds(),
                millisecond: date.getUTCMilliseconds()
            };
        }
    };

    // Override DateTime methods to respect timezone
    DateTime.prototype.year = function () {
        return this._getTimezoneAdjustedDate().year;
    };

    DateTime.prototype.month = function () {
        return this._getTimezoneAdjustedDate().month;
    };

    DateTime.prototype.date = function () {
        return this._getTimezoneAdjustedDate().date;
    };

    DateTime.prototype.day = function () {
        return this._getTimezoneAdjustedDate().day;
    };

    DateTime.prototype.hour = function () {
        return this._getTimezoneAdjustedDate().hour;
    };

    DateTime.prototype.minute = function () {
        return this._getTimezoneAdjustedDate().minute;
    };

    DateTime.prototype.second = function () {
        return this._getTimezoneAdjustedDate().second;
    };

    DateTime.prototype.millisecond = function () {
        return this._getTimezoneAdjustedDate().millisecond;
    };
}

export default install;
