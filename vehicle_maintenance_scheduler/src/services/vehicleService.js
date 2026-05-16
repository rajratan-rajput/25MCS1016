const axiosInstance = require('../config/axiosConfig');
const logger = require('../../logging_middleware/logger');

/**
 * Service to handle external API interactions for Vehicles
 */
class VehicleService {
  /**
   * Fetches the list of vehicle tasks from the external protected API.
   * @returns {Promise<Array>} List of vehicles
   */
  static async fetchVehicles() {
    try {
      await logger.info('service', 'Initiating request to fetch vehicles from external API');
      
      const response = await axiosInstance.get('/vehicles');
      
      const vehicles = response.data?.vehicles;
      
      // Validation check for invalid response structure or empty data
      if (!vehicles || !Array.isArray(vehicles)) {
        await logger.warn('service', 'Fetched vehicles response is invalid or missing "vehicles" array');
        throw new Error('Invalid response structure from /vehicles API');
      }

      if (vehicles.length === 0) {
        await logger.warn('service', 'Fetched vehicles array is empty');
      } else {
        await logger.info('service', `Successfully fetched ${vehicles.length} vehicle tasks`);
      }

      return vehicles;
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message;
      await logger.error('service', `Failed to fetch vehicles: ${errorMessage}`);
      
      // Rethrow to be caught by the async handler and error middleware
      const customError = new Error(`Vehicle API Error: ${errorMessage}`);
      customError.statusCode = error.response?.status || 500;
      throw customError;
    }
  }
}

module.exports = VehicleService;
