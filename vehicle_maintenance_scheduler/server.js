const dotenv = require('dotenv');
const app = require('./src/app');
const logger = require('./logging_middleware/logger');

dotenv.config();

const PORT = process.env.PORT || 3000;

// Start the Express server
app.listen(PORT, async () => {
  await logger.info('backend', `Server started successfully on port ${PORT}`);
  console.log(`Server is running on http://localhost:${PORT}`);
});

// Handle uncaught exceptions and rejections globally
process.on('unhandledRejection', async (err) => {
  await logger.fatal('backend', `Unhandled Rejection: ${err.message}`);
  process.exit(1);
});

process.on('uncaughtException', async (err) => {
  await logger.fatal('backend', `Uncaught Exception: ${err.message}`);
  process.exit(1);
});
