const express = require('express');
const SchedulerController = require('../controllers/schedulerController');

const router = express.Router();

// Define the schedule route
router.get('/schedule', SchedulerController.getSchedule);

module.exports = router;
