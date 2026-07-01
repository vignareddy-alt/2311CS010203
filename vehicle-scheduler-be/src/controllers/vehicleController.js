const vehicleService = require("../services/vehicleService");

exports.scheduleVehicles = async (req, res) => {

    try {

        const result = await vehicleService.scheduleVehicles();

        res.status(200).json(result);

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};