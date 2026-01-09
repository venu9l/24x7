# 24x7 Examples

This directory contains practical examples demonstrating various features of the 24x7 library.

## Running Examples

All examples are ES modules and can be run with Node.js (14+) that supports ES modules.

The project includes a `package.json` with `"type": "module"` which enables ES module support:

```bash
# Run a specific example
node examples/basic-usage.js

# Run other examples
node examples/date-ranges.js
node examples/business-days.js
node examples/freeze-time.js
node examples/formatting.js
node examples/plugins.js
node examples/real-world.js
```

**Note**: The `package.json` file must be present in the project root with `"type": "module"` for ES modules to work. If you're getting "Cannot use import statement outside a module" errors, make sure the `package.json` file exists.

## Example Files

### `basic-usage.js`
Core functionality examples:
- Creating dates from various inputs
- Immutable operations
- Method chaining
- Date manipulation
- Date comparison
- Getting date information
- Start/end of periods
- Conversion methods

### `intervals.js`
First-class interval functionality:
- Creating intervals (end-exclusive by default)
- Checking if dates or intervals are contained
- Overlap detection
- Intersection and clamping
- Splitting and iteration
- Duration calculations
- Merging intervals

### `date-ranges.js`
First-class date range functionality:
- Creating ranges
- Checking if dates are in range
- Iterating over ranges
- Overlap detection
- Real-world use cases (event validation, booking conflicts)

### `business-days.js`
Business-aware date math:
- Adding/subtracting business days
- Custom weekend configurations
- Holiday exclusion
- Counting business days
- Real-world scenarios (invoices, SLAs, project timelines)

### `freeze-time.js`
Deterministic time control for testing:
- Freezing and unfreezing time
- Testing scenarios
- Integration patterns
- Best practices

### `formatting.js`
Date formatting examples:
- Common date formats
- Human-readable formats
- Time formats
- Custom patterns
- Real-world formatting needs

### `plugins.js`
Creating and using custom plugins:
- Basic plugin structure
- Age calculation plugin
- Quarter methods plugin
- Relative time plugin
- Working days plugin
- Static method plugins

### `real-world.js`
Practical applications:
- Subscription management
- Project timeline calculation
- Event scheduling with conflict detection
- SLA monitoring
- Holiday calendar
- Date range utilities

## Notes

- All examples use ES module syntax (`import`/`export`)
- Examples assume the library is installed or the path is correct
- Some examples use `_tx.freeze()` - remember to unfreeze in production code
- Examples are meant to be educational and may need adaptation for production use

