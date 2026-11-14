const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const logger = require("morgan");
const cors = require("cors");

const indexRouter = require("./routes/index");

const app = express();

// Logic that makes me switch between the two frontend origins START
const whitelist = [
  // "http://localhost:3000", // Allow only frontend origin (IN DEV MODE)
  "http://localhost:5174", // Allow only frontend origin (IN DEV MODE)
  "http://192.168.49.2:30080", // Allow only frontend origin (MINIKUBE FRONTEND NODE PORT)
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
// Logic that makes me switch between the two frontend origins END

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

app.use("/", indexRouter);

module.exports = app;
