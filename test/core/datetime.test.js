/**
 * DateTime Core Tests
 */

import { DateTime } from "../../src/core/datetime.js";
import { describe, it, assert } from "../test-utils.js";

describe("DateTime Core", () => {
    describe("Constructor", () => {
        it("should create DateTime from Date object", () => {
            const date = new Date("2025-01-15T10:00:00Z");
            const dt = new DateTime(date);
            assert(dt instanceof DateTime);
            assert(dt.toDate() instanceof Date);
        });

        it("should clone Date to prevent mutation", () => {
            const date = new Date("2025-01-15T10:00:00Z");
            const dt = new DateTime(date);
            date.setFullYear(2026);
            assert(dt.year() === 2025);
        });

        it("should throw on invalid Date", () => {
            const invalidDate = new Date("invalid");
            assert.throws(() => new DateTime(invalidDate), TypeError);
        });
    });

    describe("Immutability", () => {
        it("should be immutable by default", () => {
            const dt = new DateTime(new Date("2025-01-15T10:00:00Z"));
            assert(dt.isImmutable() === true);
        });

        it("should allow setting immutability", () => {
            const dt = new DateTime(new Date("2025-01-15T10:00:00Z"));
            dt.immutable(false);
            assert(dt.isImmutable() === false);
        });
    });

    describe("Date Information", () => {
        it("should get year", () => {
            const dt = new DateTime(new Date("2025-01-15T10:00:00Z"));
            assert(dt.year() === 2025);
        });

        it("should get month (0-11)", () => {
            const dt = new DateTime(new Date("2025-01-15T10:00:00Z"));
            assert(dt.month() === 0); // January is 0
        });

        it("should get date (day of month)", () => {
            const dt = new DateTime(new Date("2025-01-15T10:00:00Z"));
            assert(dt.date() === 15);
        });

        it("should get day of week", () => {
            const dt = new DateTime(new Date("2025-01-15T10:00:00Z")); // Wednesday
            assert(dt.day() === 3);
        });

        it("should get hour", () => {
            const dt = new DateTime(new Date("2025-01-15T10:00:00Z"));
            // Hour depends on timezone, so just check it's a number
            assert(typeof dt.hour() === "number");
            assert(dt.hour() >= 0 && dt.hour() < 24);
        });

        it("should get minute", () => {
            const dt = new DateTime(new Date("2025-01-15T10:30:00Z"));
            // Minute depends on timezone, so just check it's a number
            assert(typeof dt.minute() === "number");
            assert(dt.minute() >= 0 && dt.minute() < 60);
        });

        it("should get second", () => {
            const dt = new DateTime(new Date("2025-01-15T10:00:45Z"));
            assert(dt.second() === 45);
        });
    });

    describe("Date Manipulation", () => {
        it("should add milliseconds", () => {
            const dt = new DateTime(new Date("2025-01-15T10:00:00Z"));
            const result = dt.add(1000);
            assert(result.getTime() === dt.getTime() + 1000);
            assert(result !== dt); // New instance
        });

        it("should subtract milliseconds", () => {
            const dt = new DateTime(new Date("2025-01-15T10:00:00Z"));
            const result = dt.subtract(1000);
            assert(result.getTime() === dt.getTime() - 1000);
        });

        it("should add years", () => {
            const dt = new DateTime(new Date("2025-01-15T10:00:00Z"));
            const result = dt.addYears(1);
            assert(result.year() === 2026);
        });

        it("should add months", () => {
            const dt = new DateTime(new Date("2025-01-15T10:00:00Z"));
            const result = dt.addMonths(1);
            assert(result.month() === 1); // February
        });

        it("should add days", () => {
            const dt = new DateTime(new Date("2025-01-15T10:00:00Z"));
            const result = dt.addDays(1);
            assert(result.date() === 16);
        });

        it("should add hours", () => {
            const dt = new DateTime(new Date("2025-01-15T10:00:00Z"));
            const result = dt.addHours(2);
            // Check that time increased by 2 hours (7200000 ms)
            assert(result.getTime() === dt.getTime() + 2 * 60 * 60 * 1000);
        });
    });

    describe("Date Comparison", () => {
        it("should check if before", () => {
            const dt1 = new DateTime(new Date("2025-01-15T10:00:00Z"));
            const dt2 = new DateTime(new Date("2025-01-16T10:00:00Z"));
            assert(dt1.isBefore(dt2) === true);
            assert(dt2.isBefore(dt1) === false);
        });

        it("should check if after", () => {
            const dt1 = new DateTime(new Date("2025-01-15T10:00:00Z"));
            const dt2 = new DateTime(new Date("2025-01-16T10:00:00Z"));
            assert(dt2.isAfter(dt1) === true);
            assert(dt1.isAfter(dt2) === false);
        });

        it("should check if same", () => {
            const dt1 = new DateTime(new Date("2025-01-15T10:00:00Z"));
            const dt2 = new DateTime(new Date("2025-01-15T10:00:00Z"));
            assert(dt1.isSame(dt2) === true);
        });

        it("should check if between", () => {
            const dt = new DateTime(new Date("2025-01-15T10:00:00Z"));
            const start = new DateTime(new Date("2025-01-14T10:00:00Z"));
            const end = new DateTime(new Date("2025-01-16T10:00:00Z"));
            assert(dt.isBetween(start, end) === true);
        });
    });

    describe("Conversion", () => {
        it("should convert to Date", () => {
            const date = new Date("2025-01-15T10:00:00Z");
            const dt = new DateTime(date);
            const converted = dt.toDate();
            assert(converted instanceof Date);
            assert(converted.getTime() === date.getTime());
            assert(converted !== date); // Cloned
        });

        it("should convert to timestamp", () => {
            const date = new Date("2025-01-15T10:00:00Z");
            const dt = new DateTime(date);
            assert(dt.getTime() === date.getTime());
            assert(dt.valueOf() === date.getTime());
        });

        it("should convert to ISO string", () => {
            const dt = new DateTime(new Date("2025-01-15T10:00:00Z"));
            const iso = dt.toISOString();
            assert(typeof iso === "string");
            assert(iso.includes("2025-01-15"));
        });
    });
});
