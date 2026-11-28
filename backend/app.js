const express = require("express");
const logger = require("morgan");
const cors = require("cors");

const indexRouter = require("./routes/index");

const app = express();

// Logic that makes me switch between the two frontend origins(ORS configuration) START
const whitelist = [
  // "http://localhost:3000", // Allow only frontend origin (IN DEV MODE)
  "http://localhost:5174", // Allow only frontend origin (IN DEV MODE)
];

const corsOptions = {
  origin: function (origin, callback) {
    if (!origin || whitelist.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
};

app.use(cors(corsOptions));
// Logic that makes me switch between the two frontend origins(ORS configuration) END

// Development logging
if (process.env.NODE_ENV === "development") {
  app.use(logger("dev"));
}

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Routes
// app.use("/api", indexRouter);
app.use("/", indexRouter);

// 404 handler
app.use((req, res, next) => {
  res.status(404).json({
    error: "Route not found",
  });
});

// Centralized error handler
app.use((err, req, res, next) => {
  console.error(err);

  res.status(err.status || 500).json({
    error:
      process.env.NODE_ENV === "development"
        ? err.message
        : "Internal server error",
  });
});

module.exports = app;
