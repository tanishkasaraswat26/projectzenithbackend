const axios = require("axios");

const getLocation = async (req, res) => {
  try {
    const { lat, lon } = req.query;

    if (!lat || !lon) {
      return res.status(400).json({
        error: "Latitude and Longitude are required",
      });
    }

    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`;

    const response = await axios.get(url, {
  headers: {
    "User-Agent": "MyLocationApp/1.0 (tanishkasaraswat125@gmail.com)",
    "Accept": "application/json"
  }
});

    res.json(response.data);
  } catch (error) {
  console.error(error.message);

  res.status(500).json({
    error: "Unable to fetch location data",
    details: error.message,
  });
}
};

module.exports = { getLocation };