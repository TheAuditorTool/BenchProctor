const express = require("express");
const session = require("express-session");
const multer = require("multer");

const createLabel = require("./label_create").createLabel;
const buildThreshold = require("./build_threshold").buildThreshold;
const pruneRoster = require("./prune_roster").pruneRoster;
const collectRoster = require("./collect_roster").collectRoster;
const mergeDigest = require("./merge_digest").mergeDigest;
const exportWindow = require("./export_window").exportWindow;
const loadSummary = require("./load_summary").loadSummary;
const formatReport = require("./format_report").formatReport;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/createLabel", createLabel);
app.post("/buildThreshold", buildThreshold);
app.post("/pruneRoster", pruneRoster);
app.post("/collectRoster", collectRoster);
app.post("/mergeDigest", mergeDigest);
app.post("/exportWindow", exportWindow);
app.post("/loadSummary", loadSummary);
app.post("/formatReport", formatReport);

app.listen(3000, "0.0.0.0");
