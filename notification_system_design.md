# Notification System Design

## Objective

Design a scalable and modular backend system for handling notification scheduling, task optimization, and centralized logging.

---

## System Components

### 1. API Server
Handles incoming client requests and exposes REST APIs using Express.js.

### 2. Logging Middleware
A reusable centralized logging utility that captures:
- incoming requests
- errors
- service execution
- optimization flow

Logs are forwarded to an external logging API.

### 3. Scheduler Service
Responsible for:
- fetching depot data
- fetching vehicle task data
- processing optimization logic

### 4. Optimization Engine
Implements the 0/1 Knapsack Dynamic Programming algorithm to:
- maximize impact score
- stay within mechanic hour constraints

### 5. Error Handling Middleware
Centralized middleware to handle:
- invalid routes
- API failures
- internal server errors

---

## Request Flow

1. Client sends request to `/api/schedule`
2. Request is logged using middleware
3. Backend fetches depots and vehicle tasks from external APIs
4. Optimization engine calculates optimal task selection
5. Response is returned to client
6. Execution logs are generated throughout the process

---

## Scalability Features

- Modular architecture
- Service-based structure
- Reusable logging utility
- Centralized error handling
- Environment variable configuration

---

## Technologies Used

- Node.js
- Express.js
- Axios
- JavaScript
- REST APIs

---

## Folder Structure

```text
logging_middleware/
vehicle_maintenance_scheduler/

Key Features
External API integration
Bearer token authentication
Centralized logging
Dynamic programming optimization
Production-style backend architecture