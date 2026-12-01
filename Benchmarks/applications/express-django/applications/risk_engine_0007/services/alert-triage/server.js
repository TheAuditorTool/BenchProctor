const express = require("express");
const session = require("express-session");

const triageAlert = require("./alert_triage").triageAlert;
const exportSchedule = require("./export_schedule").exportSchedule;
const buildDigest = require("./build_digest").buildDigest;
const archiveSnapshot = require("./archive_snapshot").archiveSnapshot;
const archiveThreshold = require("./archive_threshold").archiveThreshold;
const validateBundle = require("./validate_bundle").validateBundle;
const buildManifest = require("./build_manifest").buildManifest;
const renderDigest = require("./render_digest").renderDigest;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/triageAlert", route(triageAlert));
app.post("/exportSchedule", route(exportSchedule));
app.post("/buildDigest/:id", route(buildDigest));
app.post("/archiveSnapshot", route(archiveSnapshot));
app.post("/archiveThreshold", route(archiveThreshold));
app.post("/validateBundle", route(validateBundle));
app.post("/buildManifest/:id", route(buildManifest));
app.post("/renderDigest", route(renderDigest));

app.listen(3000, "0.0.0.0");
