/**
 * Plugin System
 * 
 * Allows extending DateTime instances with additional functionality.
 * Plugins are tree-shakable and must not depend on each other implicitly.
 */

/**
 * Extends the DateTime prototype with plugin methods
 * @param {Function|Object|string} plugin - Plugin function, method name, or object with install method
 * @param {Function} method - Optional method function (when plugin is a string name)
 * @returns {void}
 */
export function extend(DateTime, plugin, method) {
  // Case 1: x.extend('methodName', function() { ... })
  if (typeof plugin === 'string' && typeof method === 'function') {
    DateTime.prototype[plugin] = method;
    return;
  }

  // Case 2: x.extend(function() { ... }) - function is the method itself
  if (typeof plugin === 'function') {
    // If function has 1 parameter, assume it's an install function (DateTime) => { ... }
    if (plugin.length === 1) {
      plugin(DateTime);
      return;
    }
    
    // Otherwise, treat it as a method - use function name
    if (plugin.name) {
      DateTime.prototype[plugin.name] = plugin;
      return;
    }
    
    // Anonymous function without name - throw error
    throw new TypeError('Plugin function must have a name when used as a method. Use: x.extend("methodName", function() { ... }) or function methodName() { ... }');
  }

  // Case 3: Object with install method
  if (typeof plugin === 'object' && plugin !== null) {
    if (typeof plugin.install === 'function') {
      plugin.install(DateTime);
      return;
    }
  }

  throw new TypeError('Plugin must be a function, a string with method, or an object with an install() method');
}

