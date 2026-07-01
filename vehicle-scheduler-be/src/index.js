const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Server Working");
});

const vehicleRoutes = require("./routes/vehicleRoutes");

app.use("/api", vehicleRoutes);

const PORT = 3000;

const server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

server.on("close", () => {
    console.log("Server Closed");
});