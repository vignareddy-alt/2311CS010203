const express = require("express");

const router = express.Router();

const vehicleController = require("../controllers/vehicleController");

router.get("/schedule", vehicleController.scheduleVehicles);

module.exports = router;