const SchedulerService = require('../services/schedulerService');
const asyncHandler = require('../utils/asyncHandler');
const logger = require('../../logging_middleware/logger');

class SchedulerController {
  /**
   * Handles the request to generate and return the optimal schedule.
   * @route GET /schedule
   */
  static getSchedule = asyncHandler(async (req, res) => {
    await logger.info('controller', 'Received request for /schedule');

    // Delegate business logic to the service layer
    const schedule = await SchedulerService.generateSchedule();

    await logger.info('controller', 'Successfully processed /schedule request');

    res.status(200).json({
      success: true,
      data: schedule
    });
  });
}

module.exports = SchedulerController;
