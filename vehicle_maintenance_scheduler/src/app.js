const express = require('express');
const cors = require('cors');
const schedulerRoutes = require('./routes/schedulerRoutes');
const errorHandler = require('./middleware/errorMiddleware');
const logger = require('../logging_middleware/logger');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Log incoming requests globally
app.use(async (req, res, next) => {
  await logger.info('route', `Incoming ${req.method} request to ${req.originalUrl}`);
  next();
});

// API Routes
app.use('/api', schedulerRoutes);

// 404 Route Not Found handling
app.use((req, res, next) => {
  const error = new Error(`Route Not Found - ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
});

// Centralized error handling middleware
app.use(errorHandler);

module.exports = app;
