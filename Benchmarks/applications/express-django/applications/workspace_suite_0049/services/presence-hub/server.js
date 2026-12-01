const express = require("express");
const session = require("express-session");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const trackPresence = require("./presence_track").trackPresence;
const compactLedger = require("./compact_ledger").compactLedger;
const publishMembership = require("./publish_membership").publishMembership;
const buildRoster = require("./build_roster").buildRoster;
const fetchConfig = require("./fetch_config").fetchConfig;
const formatProfile = require("./format_profile").formatProfile;
const renderProfile = require("./render_profile").renderProfile;
const validateRoster = require("./validate_roster").validateRoster;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/trackPresence", trackPresence);
app.post("/compactLedger", compactLedger);
app.post("/publishMembership", publishMembership);
app.post("/buildRoster", buildRoster);
app.post("/fetchConfig", fetchConfig);
app.post("/formatProfile", formatProfile);
app.post("/renderProfile", renderProfile);
app.post("/validateRoster", validateRoster);

app.listen(3000, "0.0.0.0");
