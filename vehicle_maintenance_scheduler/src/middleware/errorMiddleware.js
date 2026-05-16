const logger = require('../../logging_middleware/logger');

/**
 * Centralized Error Handling Middleware
 * Captures all unhandled errors, logs them to external API, and returns a standard JSON response.
 */
const errorHandler = async (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  // Log the error to the external API using our custom logger
  await logger.error('middleware', `Error: ${message} | Route: ${req.originalUrl} | Method: ${req.method} | Stack: ${err.stack}`);

  res.status(statusCode).json({
    success: false,
    error: {
      message,
      statusCode
    }
  });
};

module.exports = errorHandler;
