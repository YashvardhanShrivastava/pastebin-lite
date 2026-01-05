const express = require("express");
const cors = require("cors");

const healthRoute = require("./routes/health");
const pastesRoute = require("./routes/pastes");
const viewRoute = require("./routes/view"); 

const app = express();

app.use(cors());
app.use(express.json());

// API routes
app.use("/api/healthz", healthRoute);
app.use("/api/pastes", pastesRoute);

// HTML route
app.use("/p", viewRoute); 

module.exports = app;
