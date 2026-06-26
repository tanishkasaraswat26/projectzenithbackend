const axios = require("axios");

const getISS = async (req, res) => {
  try {
    const response = await axios.get("http://api.open-notify.org/iss-now.json");

    const iss = response.data;

res.json({
  latitude: iss.iss_position.latitude,
  longitude: iss.iss_position.longitude,
  timestamp: iss.timestamp,
  status: iss.message
});
  } catch (error) {
    res.status(500).json({
      error: "Unable to fetch ISS data"
    });
  }
};

module.exports = { getISS };