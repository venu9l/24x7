/**
 * Real-World Use Cases
 *
 * Demonstrates practical applications of 24x7
 */

import _tx from "../src/index.js";

console.log("=== Real-World Use Cases ===\n");

// 1. Subscription management
console.log("1. Subscription Management:");
function calculateSubscriptionDates(startDate, billingCycleMonths) {
    const start = _tx(startDate);
    const nextBilling = start.addMonths(billingCycleMonths);
    const expiry = nextBilling.subtract(1).endOfDay();

    return {
        startDate: start.format("YYYY-MM-DD"),
        nextBillingDate: nextBilling.format("YYYY-MM-DD"),
        expiryDate: expiry.format("YYYY-MM-DD"),
        daysUntilRenewal: _tx().businessDaysUntil(nextBilling, {
            weekends: [0, 6]
        })
    };
}

const subscription = calculateSubscriptionDates("2025-01-01", 1);
console.log("Subscription Details:");
Object.entries(subscription).forEach(([key, value]) => {
    console.log(`  ${key}: ${value}`);
});
console.log();

// 2. Project timeline calculation
console.log("2. Project Timeline Calculation:");
function calculateProjectTimeline(startDate, phases) {
    let currentDate = _tx(startDate);
    const timeline = [];

    for (const phase of phases) {
        const phaseStart = currentDate;
        const phaseEnd = phaseStart.addBusinessDays(phase.days, {
            weekends: [0, 6],
            holidays: phase.holidays || []
        });

        timeline.push({
            name: phase.name,
            start: phaseStart.format("YYYY-MM-DD"),
            end: phaseEnd.format("YYYY-MM-DD"),
            duration: phase.days
        });

        currentDate = phaseEnd.addDays(1);
    }

    return timeline;
}

const phases = [
    { name: "Planning", days: 5 },
    { name: "Development", days: 10, holidays: ["2025-01-15"] },
    { name: "Testing", days: 5 }
];

const projectTimeline = calculateProjectTimeline("2025-01-01", phases);
console.log("Project Timeline:");
projectTimeline.forEach((phase) => {
    console.log(
        `  ${phase.name}: ${phase.start} to ${phase.end} (${phase.duration} days)`
    );
});
console.log();

// 3. Event scheduling with conflict detection
console.log("3. Event Scheduling with Conflict Detection:");
class EventScheduler {
    constructor() {
        this.events = [];
    }

    addEvent(name, startDate, endDate) {
        const newEvent = {
            name,
            range: _tx(startDate).range(endDate)
        };

        // Check for conflicts
        const hasConflict = this.events.some((event) =>
            newEvent.range.overlaps(event.range)
        );

        if (hasConflict) {
            throw new Error(`Event "${name}" conflicts with existing event`);
        }

        this.events.push(newEvent);
        return this;
    }

    getEvents() {
        return this.events.map((event) => ({
            name: event.name,
            start: event.range.start().format("YYYY-MM-DD"),
            end: event.range.end().format("YYYY-MM-DD")
        }));
    }
}

const scheduler = new EventScheduler();
try {
    scheduler
        .addEvent("Conference", "2025-01-10", "2025-01-12")
        .addEvent("Workshop", "2025-01-15", "2025-01-16");

    console.log("Events scheduled:");
    scheduler.getEvents().forEach((event) => {
        console.log(`  ${event.name}: ${event.start} to ${event.end}`);
    });

    // Try to add conflicting event
    scheduler.addEvent("Meeting", "2025-01-11", "2025-01-13");
} catch (error) {
    console.log("Conflict detected:", error.message);
}
console.log();

// 4. SLA monitoring
console.log("4. SLA Monitoring:");
class SLAMonitor {
    constructor(slaBusinessDays, holidays = []) {
        this.slaBusinessDays = slaBusinessDays;
        this.holidays = holidays;
    }

    checkTicket(ticketId, createdAt) {
        const created = _tx(createdAt);
        const deadline = created.addBusinessDays(this.slaBusinessDays, {
            weekends: [0, 6],
            holidays: this.holidays
        });

        const today = _tx();
        const daysRemaining = today.businessDaysUntil(deadline, {
            weekends: [0, 6],
            holidays: this.holidays
        });

        return {
            ticketId,
            createdAt: created.format("YYYY-MM-DD"),
            deadline: deadline.format("YYYY-MM-DD"),
            daysRemaining,
            status: today.isAfter(deadline)
                ? "OVERDUE"
                : daysRemaining <= 1
                ? "URGENT"
                : "OK"
        };
    }
}

const monitor = new SLAMonitor(5, ["2025-01-15"]);
const ticket = monitor.checkTicket("TICKET-001", "2025-01-10");
console.log("SLA Status:");
Object.entries(ticket).forEach(([key, value]) => {
    console.log(`  ${key}: ${value}`);
});
console.log();

// 5. Holiday calendar
console.log("5. Holiday Calendar:");
class HolidayCalendar {
    constructor() {
        this.holidays = [];
    }

    addHoliday(date, name) {
        this.holidays.push({
            date: _tx(date).format("YYYY-MM-DD"),
            name
        });
        return this;
    }

    isHoliday(date) {
        const dateStr = _tx(date).format("YYYY-MM-DD");
        return this.holidays.some((h) => h.date === dateStr);
    }

    getHolidaysInRange(startDate, endDate) {
        const range = _tx(startDate).range(endDate);
        return this.holidays.filter((h) => range.contains(h.date));
    }

    getBusinessDaysInRange(startDate, endDate) {
        const range = _tx(startDate).range(endDate);
        const holidayDates = this.holidays.map((h) => h.date);
        return range
            .toArray()
            .filter((day) =>
                day.isBusinessDay({ weekends: [0, 6], holidays: holidayDates })
            );
    }
}

const calendar = new HolidayCalendar();
calendar
    .addHoliday("2025-01-01", "New Year")
    .addHoliday("2025-01-15", "Company Holiday")
    .addHoliday("2025-12-25", "Christmas");

console.log("Holidays in January 2025:");
const janHolidays = calendar.getHolidaysInRange("2025-01-01", "2025-01-31");
janHolidays.forEach((h) => {
    console.log(`  ${h.date}: ${h.name}`);
});

console.log("Business days in January 2025:");
const businessDays = calendar.getBusinessDaysInRange(
    "2025-01-01",
    "2025-01-31"
);
console.log(`  Total: ${businessDays.length} business days`);
console.log();

// 6. Date range utilities
console.log("6. Date Range Utilities:");
function getDateRangesForMonth(year, month) {
    const start = _tx(`${year}-${String(month + 1).padStart(2, "0")}-01`);
    const end = start.endOfMonth();
    const range = start.range(end);

    return {
        month: start.format("MMMM YYYY"),
        start: start.format("YYYY-MM-DD"),
        end: end.format("YYYY-MM-DD"),
        totalDays: range.days(),
        weekdays: range.toArray().filter((d) => {
            const day = d.day();
            return day !== 0 && day !== 6;
        }).length,
        weekends: range.toArray().filter((d) => {
            const day = d.day();
            return day === 0 || day === 6;
        }).length
    };
}

const january = getDateRangesForMonth(2025, 0);
console.log("January 2025 Statistics:");
Object.entries(january).forEach(([key, value]) => {
    console.log(`  ${key}: ${value}`);
});
console.log();

console.log("=== Real-World Use Cases Complete ===");
