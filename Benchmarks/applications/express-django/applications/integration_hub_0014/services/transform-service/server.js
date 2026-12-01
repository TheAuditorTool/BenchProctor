const express = require("express");
const session = require("express-session");

const transformPayload = require("./payload_transform").transformPayload;
const summarizeThreshold = require("./summarize_threshold").summarizeThreshold;
const validateWebhook = require("./validate_webhook").validateWebhook;
const buildWindow = require("./build_window").buildWindow;
const prunePartner = require("./prune_partner").prunePartner;
const pruneSchedule = require("./prune_schedule").pruneSchedule;
const formatProfile = require("./format_profile").formatProfile;
const fetchWebhook = require("./fetch_webhook").fetchWebhook;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/transformPayload", transformPayload);
app.post("/summarizeThreshold", summarizeThreshold);
app.post("/validateWebhook", validateWebhook);
app.post("/buildWindow", buildWindow);
app.post("/prunePartner", prunePartner);
app.post("/pruneSchedule", pruneSchedule);
app.post("/formatProfile", formatProfile);
app.post("/fetchWebhook", fetchWebhook);

app.listen(3000, "0.0.0.0");
