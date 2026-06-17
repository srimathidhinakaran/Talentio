const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

console.log("SERVER FILE:", __filename);

const startServer = async () => {
  try {
    await connectDB();

    const app = express();

    // Manual CORS configuration
    app.use((req, res, next) => {
      res.setHeader("Access-Control-Allow-Origin", "*");
      res.setHeader(
        "Access-Control-Allow-Methods",
        "GET, POST, PUT, DELETE, OPTIONS"
      );
      res.setHeader(
        "Access-Control-Allow-Headers",
        "Content-Type, Authorization"
      );

      if (req.method === "OPTIONS") {
        return res.sendStatus(200);
      }

      next();
    });

    console.log("CORS ENABLED");

    app.use(express.json());

    // Test Route
    app.get("/check", (req, res) => {
      res.json({
        status: "NEW_SERVER_RUNNING",
        cors: "OPEN",
      });
    });

    // ATM Routes
    app.use("/api/atm", require("./routes/atmRoutes"));

    // Error Handler
    app.use((err, req, res, next) => {
      console.error(err.stack);

      res.status(500).json({
        message: err.message,
      });
    });

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server Running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server Startup Error:", error);
  }
};

startServer();