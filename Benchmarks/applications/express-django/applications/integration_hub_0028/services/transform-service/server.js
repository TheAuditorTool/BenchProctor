const express = require("express");
const session = require("express-session");
const multer = require("multer");

const transformPayload = require("./payload_transform").transformPayload;
const rotateThreshold = require("./rotate_threshold").rotateThreshold;
const rotateRoster = require("./rotate_roster").rotateRoster;
const loadThreshold = require("./load_threshold").loadThreshold;
const renderWindow = require("./render_window").renderWindow;
const buildPartner = require("./build_partner").buildPartner;
const validateThreshold = require("./validate_threshold").validateThreshold;
const renderSnapshot = require("./render_snapshot").renderSnapshot;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/transformPayload", transformPayload);
app.post("/rotateThreshold", rotateThreshold);
app.post("/rotateRoster", rotateRoster);
app.post("/loadThreshold", loadThreshold);
app.post("/renderWindow", renderWindow);
app.post("/buildPartner", buildPartner);
app.post("/validateThreshold", validateThreshold);
app.post("/renderSnapshot", renderSnapshot);

app.listen(3000, "0.0.0.0");
