const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.static("public"));

app.get("/api/flights", async (req, res) => {
    try {

        const response = await axios.get(
            "https://opensky-network.org/api/states/all"
        );

        res.json(response.data);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Fehler beim Laden"
        });
    }
});

app.listen(3000, () => {
    console.log("Server läuft auf Port 3000");
});