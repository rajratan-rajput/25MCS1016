const axios = require('axios');
const dotenv = require('dotenv');

dotenv.config();

const BASE_URL = process.env.BASE_URL || 'http://4.224.186.213/evaluation-service';
const TOKEN = process.env.TOKEN;

/**
 * Allowed values from evaluation constraints
 */
const VALID_STACKS = ['backend'];

const VALID_LEVELS = [
  'debug',
  'info',
  'warn',
  'error',
  'fatal'
];

const VALID_PACKAGES = [
  'cache',
  'controller',
  'cron_job',
  'db',
  'domain',
  'handler',
  'repository',
  'route',
  'service',
  'auth',
  'config',
  'middleware',
  'utils'
];

/**
 * Centralized Logging Utility
 * Sends logs to external logging API
 */
const Log = async (stack, level, pkg, message) => {

  const timestamp = new Date().toISOString();

  /**
   * Input validation
   */
  stack = VALID_STACKS.includes(stack)
    ? stack
    : 'backend';

  level = VALID_LEVELS.includes(level)
    ? level
    : 'info';

  pkg = VALID_PACKAGES.includes(pkg)
    ? pkg
    : 'utils';

  /**
   * Clean and limit message
   * External API is strict about payload size
   */
  const cleanedMessage = String(message)
    .replace(/\n/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 120);

  /**
   * Local console logging
   */
  console.log(
    `[${timestamp}] [${level.toUpperCase()}] [${stack}] [${pkg}] ${cleanedMessage}`
  );

  try {

    if (!TOKEN) {

      console.warn(
        `[${timestamp}] [WARN] [logger] TOKEN missing in .env`
      );

      return;
    }

    /**
     * External API logging
     */
    await axios.post(
      `${BASE_URL}/logs`,
      {
        stack,
        level,
        package: pkg,
        message: cleanedMessage
      },
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          'Content-Type': 'application/json'
        },
        timeout: 3000
      }
    );

  } catch (err) {

    /**
     * Graceful failure
     */
    console.error(
      `[${timestamp}] [ERROR] [logger] External logging failed: ${err.message}`
    );
  }
};

/**
 * Helper methods
 */
const logger = {

  debug: async (pkg, message) =>
    await Log('backend', 'debug', pkg, message),

  info: async (pkg, message) =>
    await Log('backend', 'info', pkg, message),

  warn: async (pkg, message) =>
    await Log('backend', 'warn', pkg, message),

  error: async (pkg, message) =>
    await Log('backend', 'error', pkg, message),

  fatal: async (pkg, message) =>
    await Log('backend', 'fatal', pkg, message),

  Log
};

module.exports = logger;