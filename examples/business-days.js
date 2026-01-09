/**
 * Business Days Examples
 *
 * Demonstrates business-aware date math:
 * - Adding/subtracting business days
 * - Custom weekends
 * - Holiday exclusion
 * - Counting business days
 */

import _tx from "../src/index.js";

console.log("=== Business Days Examples ===\n");

// 1. Basic business day addition
console.log("1. Basic Business Day Addition:");
const startDate = _tx("2025-01-10"); // Friday
const result = startDate.addBusinessDays(5, {
    weekends: [0, 6] // Sunday and Saturday
});
console.log("Start date:", startDate.format("YYYY-MM-DD (dddd)"));
console.log("Add 5 business days:", result.format("YYYY-MM-DD (dddd)"));
console.log();

// 2. Business days with holidays
console.log("2. Business Days with Holidays:");
const holidays = ["2025-01-15", "2025-01-20"]; // Wednesday and Monday
const withHolidays = _tx("2025-01-10").addBusinessDays(5, {
    weekends: [0, 6],
    holidays
});
console.log("Start date: 2025-01-10 (Friday)");
console.log("Holidays:", holidays.join(", "));
console.log("Add 5 business days:", withHolidays.format("YYYY-MM-DD (dddd)"));
console.log();

// 3. Subtracting business days
console.log("3. Subtracting Business Days:");
const futureDate = _tx("2025-01-20");
const pastDate = futureDate.subtractBusinessDays(3, {
    weekends: [0, 6]
});
console.log("Future date:", futureDate.format("YYYY-MM-DD (dddd)"));
console.log("Subtract 3 business days:", pastDate.format("YYYY-MM-DD (dddd)"));
console.log();

// 4. Checking if date is a business day
console.log("4. Checking Business Days:");
const testDates = [
    "2025-01-15", // Wednesday (holiday)
    "2025-01-16", // Thursday
    "2025-01-18", // Saturday
    "2025-01-19" // Sunday
];

console.log("Holidays:", ["2025-01-15"].join(", "));
testDates.forEach((dateStr) => {
    const date = _tx(dateStr);
    const isBusiness = date.isBusinessDay({
        weekends: [0, 6],
        holidays: ["2025-01-15"]
    });
    console.log(
        `${date.format("YYYY-MM-DD (dddd)")}: ${
            isBusiness ? "Business day" : "Not a business day"
        }`
    );
});
console.log();

// 5. Counting business days between dates
console.log("5. Counting Business Days Between Dates:");
const start = _tx("2025-01-01");
const end = _tx("2025-01-31");
const count = start.businessDaysUntil(end, {
    weekends: [0, 6],
    holidays: ["2025-01-15"]
});
console.log(
    `From ${start.format("YYYY-MM-DD")} to ${end.format("YYYY-MM-DD")}`
);
console.log("Business days:", count);
console.log();

// 6. Custom weekends (Friday-Saturday)
console.log("6. Custom Weekends (Friday-Saturday):");
const customWeekend = _tx("2025-01-08") // Wednesday
    .addBusinessDays(3, {
        weekends: [5, 6] // Friday and Saturday
    });
console.log("Start date: 2025-01-08 (Wednesday)");
console.log("Weekend: Friday-Saturday");
console.log("Add 3 business days:", customWeekend.format("YYYY-MM-DD (dddd)"));
console.log();

// 7. No weekends (7-day work week)
console.log("7. No Weekends (7-Day Work Week):");
const noWeekend = _tx("2025-01-10").addBusinessDays(5, {
    weekends: [] // No weekends
});
console.log("Start date: 2025-01-10");
console.log("Add 5 days (no weekends):", noWeekend.format("YYYY-MM-DD"));
console.log();

// 8. Real-world example: Invoice due date
console.log("8. Real-World Example: Invoice Due Date (Net 30)");
function getInvoiceDueDate(invoiceDate, holidays = []) {
    return _tx(invoiceDate).addBusinessDays(30, {
        weekends: [0, 6],
        holidays
    });
}

const invoiceDate = "2025-01-01";
const invoiceHolidays = ["2025-01-15", "2025-01-20"];
const dueDate = getInvoiceDueDate(invoiceDate, invoiceHolidays);
console.log("Invoice date:", invoiceDate);
console.log("Due date (30 business days):", dueDate.format("YYYY-MM-DD"));
console.log();

// 9. Real-world example: SLA monitoring
console.log("9. Real-World Example: SLA Monitoring");
function checkSLA(createdDate, slaBusinessDays, holidays = []) {
    const today = _tx();
    const deadline = _tx(createdDate).addBusinessDays(slaBusinessDays, {
        weekends: [0, 6],
        holidays
    });

    const daysRemaining = today.businessDaysUntil(deadline, {
        weekends: [0, 6],
        holidays
    });

    return {
        created: _tx(createdDate).format("YYYY-MM-DD"),
        deadline: deadline.format("YYYY-MM-DD"),
        daysRemaining,
        isOverdue: today.isAfter(deadline)
    };
}

const sla = checkSLA("2025-01-10", 5, ["2025-01-15"]);
console.log("SLA Details:");
console.log("  Created:", sla.created);
console.log("  Deadline:", sla.deadline);
console.log("  Days remaining:", sla.daysRemaining);
console.log("  Is overdue:", sla.isOverdue);
console.log();

// 10. Real-world example: Project timeline
console.log("10. Real-World Example: Project Timeline");
function calculateProjectEndDate(startDate, businessDaysNeeded, holidays = []) {
    return _tx(startDate).addBusinessDays(businessDaysNeeded, {
        weekends: [0, 6],
        holidays
    });
}

const projectStart = "2025-01-01";
const projectDays = 20;
const projectHolidays = ["2025-01-15"];
const projectEnd = calculateProjectEndDate(
    projectStart,
    projectDays,
    projectHolidays
);

console.log("Project Details:");
console.log("  Start:", projectStart);
console.log("  Business days needed:", projectDays);
console.log("  End date:", projectEnd.format("YYYY-MM-DD"));
console.log();

console.log("=== Business Days Examples Complete ===");
