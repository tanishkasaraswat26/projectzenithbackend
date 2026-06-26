const axios = require("axios");

const getWeather = async (req, res) => {
  try {
    const { lat, lon } = req.query;

    if (!lat || !lon) {
      return res.status(400).json({
        error: "Latitude and Longitude are required"
      });
    }

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,cloud_cover`;

    const response = await axios.get(url);

    res.json(response.data.current);

  } catch (error) {
    res.status(500).json({
      error: "Unable to fetch weather data"
    });
  }
};

module.exports = { getWeather };