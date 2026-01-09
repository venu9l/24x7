/**
 * Factory Function Tests
 */

import _tx, { DateTime } from "../../src/index.js";
import { describe, it, assert } from "../test-utils.js";

describe("Factory Function (_tx)", () => {
    describe("Creating DateTime instances", () => {
        it("should create from no arguments (current time)", () => {
            const dt = _tx();
            assert(dt instanceof DateTime);
        });

        it("should create from ISO string", () => {
            const dt = _tx("2025-01-15T10:00:00Z");
            assert(dt.year() === 2025);
            assert(dt.month() === 0);
            assert(dt.date() === 15);
        });

        it("should create from Date object", () => {
            const date = new Date("2025-01-15T10:00:00Z");
            const dt = _tx(date);
            assert(dt.year() === 2025);
        });

        it("should create from timestamp", () => {
            const timestamp = new Date("2025-01-15T10:00:00Z").getTime();
            const dt = _tx(timestamp);
            assert(dt.year() === 2025);
        });

        it("should create with custom format", () => {
            const dt = _tx("15/01/2025 10:00", "DD/MM/YYYY HH:mm");
            assert(dt.year() === 2025);
            assert(dt.month() === 0);
            assert(dt.date() === 15);
        });

        it("should create with config object", () => {
            const dt = _tx("2025-01-15", { immutable: false });
            assert(dt.isImmutable() === false);
        });
    });

    describe("Static methods", () => {
        it("should have extend method", () => {
            assert(typeof _tx.extend === "function");
        });

        it("should have freeze method", () => {
            assert(typeof _tx.freeze === "function");
        });

        it("should have unfreeze method", () => {
            assert(typeof _tx.unfreeze === "function");
        });

        it("should have config method", () => {
            assert(typeof _tx.config === "function");
        });

        it("should have resetConfig method", () => {
            assert(typeof _tx.resetConfig === "function");
        });
    });

    describe("Freeze/Unfreeze", () => {
        it("should freeze time", () => {
            _tx.freeze("2025-01-15T10:00:00Z");
            const dt1 = _tx();
            const dt2 = _tx();
            assert(dt1.getTime() === dt2.getTime());
            _tx.unfreeze();
        });

        it("should unfreeze time", () => {
            _tx.freeze("2025-01-15T10:00:00Z");
            _tx.unfreeze();
            const dt1 = _tx();
            // Small delay to ensure different time
            const dt2 = _tx();
            // Times might be same if very fast, but unfreeze should work
            assert(_tx.isFrozen() === false);
        });

        it("should check if frozen", () => {
            _tx.freeze("2025-01-15T10:00:00Z");
            assert(_tx.isFrozen() === true);
            _tx.unfreeze();
            assert(_tx.isFrozen() === false);
        });
    });

    describe("Configuration", () => {
        it("should get config", () => {
            const config = _tx.config();
            assert(typeof config === "object");
            assert(config.immutable !== undefined);
        });

        it("should set config", () => {
            const original = _tx.config().immutable;
            _tx.config({ immutable: false });
            assert(_tx.config().immutable === false);
            _tx.config({ immutable: original }); // Restore
        });

        it("should reset config", () => {
            _tx.config({ immutable: false });
            _tx.resetConfig();
            assert(_tx.config().immutable === true);
        });
    });
});
