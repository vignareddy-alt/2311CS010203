const api = require("../utils/api");

exports.scheduleVehicles = async () => {

    const depotResponse = await api.get("/depots");

    const vehicleResponse = await api.get("/vehicles");

    return {
        depots: depotResponse.data,
        vehicles: vehicleResponse.data
    };

};