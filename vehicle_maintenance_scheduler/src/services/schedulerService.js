const DepotService = require('./depotService');
const VehicleService = require('./vehicleService');
const knapsack = require('../utils/knapsack');
const logger = require('../../logging_middleware/logger');

class SchedulerService {
  /**
   * Orchestrates the fetching of depots and vehicles, 
   * and runs the knapsack optimization for each depot.
   * @returns {Promise<Array>} The scheduled results per depot
   */
  static async generateSchedule() {
    await logger.info('service', 'Starting schedule generation process');

    // Fetch depots and vehicles concurrently to optimize response time
    const [depots, vehicles] = await Promise.all([
      DepotService.fetchDepots(),
      VehicleService.fetchVehicles()
    ]);

    await logger.info('service', 'Successfully fetched both depots and vehicles data');
    await logger.debug('service', 'Knapsack optimization started for all depots');

    const schedules = depots.map(depot => {
      const mechanicHours = depot.MechanicHours;
      const depotId = depot.ID;

      // Run knapsack dynamic programming algorithm
      const result = knapsack(vehicles, mechanicHours);

      // We log debug info per depot
      logger.debug('utils', `Calculated optimal impact score for depot ${depotId}: ${result.totalImpact}`);

      return {
        depotId,
        mechanicHours,
        selectedTasks: result.selectedTasks,
        totalImpact: result.totalImpact,
        totalDuration: result.totalDuration,
        remainingHours: result.remainingHours
      };
    });

    await logger.info('service', 'Successfully generated optimal schedules for all depots');

    return schedules;
  }
}

module.exports = SchedulerService;
