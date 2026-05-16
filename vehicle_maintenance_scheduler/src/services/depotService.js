const axiosInstance = require('../config/axiosConfig');
const logger = require('../../logging_middleware/logger');

/**
 * Service to handle external API interactions for Depots
 */
class DepotService {
  /**
   * Fetches the list of depots from the external protected API.
   * @returns {Promise<Array>} List of depots
   */
  static async fetchDepots() {
    try {
      await logger.info('service', 'Initiating request to fetch depots from external API');
      
      const response = await axiosInstance.get('/depots');
      
      const depots = response.data?.depots;
      
      // Validation check for invalid response structure or empty data
      if (!depots || !Array.isArray(depots)) {
        await logger.warn('service', 'Fetched depots response is invalid or missing "depots" array');
        throw new Error('Invalid response structure from /depots API');
      }

      if (depots.length === 0) {
        await logger.warn('service', 'Fetched depots array is empty');
      } else {
        await logger.info('service', `Successfully fetched ${depots.length} depots`);
      }

      return depots;
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message;
      await logger.error('service', `Failed to fetch depots: ${errorMessage}`);
      
      // Rethrow to be caught by the async handler and error middleware
      const customError = new Error(`Depot API Error: ${errorMessage}`);
      customError.statusCode = error.response?.status || 500;
      throw customError;
    }
  }
}

module.exports = DepotService;
