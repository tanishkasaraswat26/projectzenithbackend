const axios = require("axios");

const getSummary = async (req, res) => {
  try {
    const { lat, lon } = req.query;

if (!lat || !lon) {
  return res.status(400).json({
    error: "Latitude and Longitude are required"
  });
}
const [locationResponse, weatherResponse, issResponse] = await Promise.all([
  axios.get(
  `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`,
  {
    headers: {
      "User-Agent": "Project-Zenith/1.0"
    }
  }
) ,
  axios.get(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,cloud_cover`
  ),
  axios.get("http://api.open-notify.org/iss-now.json")
]);
const location = locationResponse.data;
const weather = weatherResponse.data.current;
const iss = issResponse.data;

res.json({
  location: {
    country: location.address.country,
    state: location.address.state,
    city: location.address.city,
    latitude: location.lat,
    longitude: location.lon
  },

  weather: {
    temperature: weather.temperature_2m,
    humidity: weather.relative_humidity_2m,
    windSpeed: weather.wind_speed_10m,
    cloudCover: weather.cloud_cover
  },

  iss: {
    latitude: iss.iss_position.latitude,
    longitude: iss.iss_position.longitude,
    timestamp: iss.timestamp
  }
});

  } catch (error) {
  console.error(error.message);

  res.status(500).json({
    error: error.message
  });
}
};

module.exports = { getSummary };