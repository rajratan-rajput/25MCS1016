/**
 * Wrapper to catch unhandled async errors in Express routes
 * and forward them to the error handling middleware.
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
