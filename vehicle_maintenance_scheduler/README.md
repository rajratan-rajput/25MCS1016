# Vehicle Maintenance Scheduler Microservice

A production-grade backend microservice built with Node.js and Express.js for the Campus Hiring Evaluation. This service orchestrates fetching depot capabilities and vehicle tasks from external APIs, dynamically applies a 0/1 Knapsack optimization algorithm to maximize task impact, and integrates with a centralized remote logging API.

## Project Overview

The core goal of this microservice is to solve a resource allocation problem. Each depot has a specific limit of mechanic hours. Each vehicle maintenance task has a specific duration and an impact score. 

The microservice selects the optimal combination of tasks for each depot such that:
1. Total task duration does not exceed the depot's available mechanic hours.
2. Total operational impact is maximized.

This is a classic **0/1 Knapsack problem**, solved optimally using Dynamic Programming within the service layer.

## Architecture

The project follows a clean **MVC + Service Layer** architecture:
- **`server.js`**: App entry point and global error catchers.
- **`src/app.js`**: Express configuration, global middlewares, and routing.
- **`src/routes`**: Maps HTTP endpoints to controller methods.
- **`src/controllers`**: Lightweight orchestrators handling HTTP requests/responses.
- **`src/services`**: Business logic, algorithm wiring, and external API integrations.
- **`src/utils`**: Pure functions, algorithms (`knapsack.js`), and wrappers.
- **`src/middleware`**: Centralized error handling.
- **`logging_middleware/`**: Core reusable remote logging utility.

## Setup Instructions

### Prerequisites
- **Node.js** (v18.x or later)
- **npm** (v9.x or later)

### Environment Setup
1. Clone or download this repository.
2. In the root directory, create a `.env` file by copying the template:
   ```bash
   cp .env.example .env
   ```
3. Open `.env` and fill in the required variables:
   - `PORT=3000`
   - `BASE_URL=http://4.224.186.213/evaluation-service`
   - `TOKEN=your_auth_token_here` (See **Authentication** section below)

### Authentication (Obtaining the TOKEN)
To get the `TOKEN` for the external APIs, use Postman to hit the evaluation registration/auth APIs:
1. `POST http://4.224.186.213/evaluation-service/register` with your details to get `clientID` and `clientSecret`.
2. `POST http://4.224.186.213/evaluation-service/auth` with the secrets to get the `access_token`.
3. Paste the `access_token` into `.env` as `TOKEN`.

### Installation
Run the following command to install all dependencies:
```bash
npm install
```

### Running the Application

**Development Mode (with auto-reload):**
```bash
npm run dev
```

**Production Mode:**
```bash
npm start
```

## API Flow & Optimization Explanation

1. **Client Request**: Client sends a `GET /api/schedule` request.
2. **Data Fetching**: The `SchedulerService` concurrently calls `DepotService` and `VehicleService`. These services use the custom `axiosInstance` (with Bearer Token authorization) to fetch data from the external APIs.
3. **Algorithm Execution**: For each depot retrieved, the `knapsack.js` utility is invoked. 
   - It builds a 2D Dynamic Programming table using `mechanicHours` as the weight limit and vehicle `duration` / `impact` as items.
   - It runs in `O(N * W)` time complexity, ensuring maximum impact.
   - It backtracks through the table to identify the exact `selectedTasks`.
4. **Response formatting**: The service packages the total impact, duration, remaining hours, and selected tasks back to the controller.
5. **Centralized Logging**: At every step (request received, API fetched, optimization started, errors caught), the `logger.js` middleware asynchronously pushes logs to the external remote API (`POST /logs`).

## Logging Architecture

The `logging_middleware/logger.js` is the cornerstone of this service's observability:
- Exports support for 5 log levels: `debug`, `info`, `warn`, `error`, `fatal`.
- Validates properties against allowed `stacks` and `packages`.
- **Properly Awaits**: The logger uses `await axios.post` to ensure the logging API request actually fires and completes, per requirements.
- **Graceful Degradation**: It has a strict 5000ms timeout and a try-catch block. If the external logging API fails or is unreachable, it logs to the local console to prevent application crashing.

## Sample API Responses

**Success Request (`GET /api/schedule`):**
```json
{
  "success": true,
  "data": [
    {
      "depotId": 1,
      "mechanicHours": 60,
      "selectedTasks": [
        {
          "TaskID": "uuid-1",
          "Duration": 30,
          "Impact": 50
        },
        {
          "TaskID": "uuid-2",
          "Duration": 28,
          "Impact": 70
        }
      ],
      "totalImpact": 120,
      "totalDuration": 58,
      "remainingHours": 2
    }
  ]
}
```

**Error Response (Missing Token or Failed API):**
```json
{
  "success": false,
  "error": {
    "message": "Depot API Error: Unauthorized access",
    "statusCode": 401
  }
}
```

## Postman Testing Steps

1. Start your server (`npm run dev`).
2. Import the provided `postman_collection.json` into your Postman application.
3. Expand the **Vehicle Maintenance Scheduler** collection.
4. Click on the **Generate Schedule** request.
5. Hit **Send**. You should see the fully optimized task allocation payload.

## Screenshots

*(In a real repository, actual image links would be placed here)*
- **Optimization Result**: `[Screenshot of Postman returning the 200 OK schedule payload]`
- **Console Logs**: `[Screenshot of the terminal showing the structured local logs and successful remote log pushes]`
