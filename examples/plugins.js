/**
 * Plugin Examples
 *
 * Demonstrates creating and using custom plugins
 */

import _tx, { DateTime } from "../src/index.js";

console.log("=== Plugin Examples ===\n");

// 1. Basic plugin example (direct method)
console.log("1. Basic Plugin Example (Direct Method):");
function greeting() {
    const hour = this.hour();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
}

_tx.extend(greeting);
console.log("Greeting at 8 AM:", _tx("2025-01-15T08:00:00").greeting());
console.log("Greeting at 2 PM:", _tx("2025-01-15T14:00:00").greeting());
console.log("Greeting at 8 PM:", _tx("2025-01-15T20:00:00").greeting());
console.log();

// 2. Age calculation plugin (function form)
console.log("2. Age Calculation Plugin (Function Form):");
const agePlugin = (DateTime) => {
    DateTime.prototype.age = function (referenceDate = _tx()) {
        const ref =
            referenceDate instanceof DateTime
                ? referenceDate
                : new DateTime(new Date(referenceDate));

        let years = ref.year() - this.year();
        const monthDiff = ref.month() - this.month();
        const dayDiff = ref.date() - this.date();

        if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
            years--;
        }

        return years;
    };
};

_tx.extend(agePlugin);
const birthDate = _tx("1990-05-15");
console.log("Birth date: 1990-05-15");
console.log("Age today:", birthDate.age());
console.log("Age on 2025-05-15:", birthDate.age(_tx("2025-05-15")));
console.log();

// 3. Quarter plugin (function form)
console.log("3. Quarter Plugin (Function Form):");
const quarterPlugin = (DateTime) => {
    DateTime.prototype.quarter = function () {
        return Math.floor(this.month() / 3) + 1;
    };

    DateTime.prototype.startOfQuarter = function () {
        const quarter = this.quarter();
        const month = (quarter - 1) * 3;
        const newDate = new Date(this._date);
        newDate.setMonth(month, 1);
        newDate.setHours(0, 0, 0, 0);
        return new DateTime(newDate);
    };

    DateTime.prototype.endOfQuarter = function () {
        const quarter = this.quarter();
        const month = quarter * 3 - 1;
        const newDate = new Date(this._date);
        newDate.setMonth(month + 1, 0);
        newDate.setHours(23, 59, 59, 999);
        return new DateTime(newDate);
    };
};

_tx.extend(quarterPlugin);
const quarterDate = _tx("2025-02-15");
console.log("Date: 2025-02-15");
console.log("Quarter:", quarterDate.quarter());
console.log(
    "Start of quarter:",
    quarterDate.startOfQuarter().format("YYYY-MM-DD")
);
console.log("End of quarter:", quarterDate.endOfQuarter().format("YYYY-MM-DD"));
console.log();

// 4. Relative time plugin (function form)
console.log("4. Relative Time Plugin (Function Form):");
const relativeTimePlugin = (DateTime) => {
    DateTime.prototype.fromNow = function () {
        const now = _tx();
        const diffMs = now.getTime() - this.getTime();
        const diffSeconds = Math.floor(diffMs / 1000);
        const diffMinutes = Math.floor(diffSeconds / 60);
        const diffHours = Math.floor(diffMinutes / 60);
        const diffDays = Math.floor(diffHours / 24);

        if (Math.abs(diffSeconds) < 60) {
            return diffSeconds >= 0 ? "just now" : "in a few seconds";
        } else if (Math.abs(diffMinutes) < 60) {
            const mins = Math.abs(diffMinutes);
            return diffMinutes >= 0
                ? `${mins} minute${mins > 1 ? "s" : ""} ago`
                : `in ${mins} minute${mins > 1 ? "s" : ""}`;
        } else if (Math.abs(diffHours) < 24) {
            const hrs = Math.abs(diffHours);
            return diffHours >= 0
                ? `${hrs} hour${hrs > 1 ? "s" : ""} ago`
                : `in ${hrs} hour${hrs > 1 ? "s" : ""}`;
        } else if (Math.abs(diffDays) < 7) {
            const days = Math.abs(diffDays);
            return diffDays >= 0
                ? `${days} day${days > 1 ? "s" : ""} ago`
                : `in ${days} day${days > 1 ? "s" : ""}`;
        } else {
            return this.format("MMM D, YYYY");
        }
    };
};

_tx.extend(relativeTimePlugin);
const past = _tx().subtractHours(2);
const future = _tx().addDays(3);
console.log("2 hours ago:", past.fromNow());
console.log("3 days from now:", future.fromNow());
console.log();

// 5. Working days plugin (function form)
console.log("5. Working Days Plugin (Function Form):");
const workingDaysPlugin = (DateTime) => {
    DateTime.prototype.isWorkingDay = function (options = {}) {
        const { weekends = [0, 6], holidays = [] } = options;
        return this.isBusinessDay({ weekends, holidays });
    };

    DateTime.prototype.nextWorkingDay = function (options = {}) {
        let current = this.addDays(1);
        while (!current.isWorkingDay(options)) {
            current = current.addDays(1);
        }
        return current;
    };

    DateTime.prototype.previousWorkingDay = function (options = {}) {
        let current = this.subtract(24 * 60 * 60 * 1000);
        while (!current.isWorkingDay(options)) {
            current = current.subtract(24 * 60 * 60 * 1000);
        }
        return current;
    };
};

_tx.extend(workingDaysPlugin);
const testDate = _tx("2025-01-18"); // Saturday
console.log("Date: 2025-01-18 (Saturday)");
console.log("Is working day:", testDate.isWorkingDay({ weekends: [0, 6] }));
console.log(
    "Next working day:",
    testDate.nextWorkingDay({ weekends: [0, 6] }).format("YYYY-MM-DD (dddd)")
);
console.log(
    "Previous working day:",
    testDate
        .previousWorkingDay({ weekends: [0, 6] })
        .format("YYYY-MM-DD (dddd)")
);
console.log();

// 6. Plugin with static methods (function form)
console.log("6. Plugin with Static Methods (Function Form):");
const staticPlugin = (DateTime) => {
    DateTime.daysInMonth = function (year, month) {
        return new DateTime(new Date(year, month + 1, 0)).date();
    };

    DateTime.isLeapYear = function (year) {
        return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    };
};

_tx.extend(staticPlugin);
console.log("Days in February 2025:", DateTime.daysInMonth(2025, 1));
console.log("Is 2024 a leap year:", DateTime.isLeapYear(2024));
console.log("Is 2025 a leap year:", DateTime.isLeapYear(2025));
console.log();

console.log("=== Plugin Examples Complete ===");
