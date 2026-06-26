const express = require("express");
const cors = require("cors");
require("dotenv").config();
const locationRoutes = require("./routes/locationRoutes");
const weatherRoutes = require("./routes/weatherRoutes");
const issRoutes = require("./routes/issRoutes");
const summaryRoutes = require("./routes/summaryRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Project Zenith Backend 🚀",
  });
});

// Server
const PORT = process.env.PORT || 5000;

app.use("/api/location", locationRoutes);
app.use("/api/weather", weatherRoutes);
app.use("/api/iss", issRoutes);
app.use("/api/summary", summaryRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
