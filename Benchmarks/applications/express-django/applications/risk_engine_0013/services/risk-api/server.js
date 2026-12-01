const express = require("express");
const session = require("express-session");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const scoreRisk = require("./risk_score").scoreRisk;
const annotateThreshold = require("./annotate_threshold").annotateThreshold;
const loadCheckpoint = require("./load_checkpoint").loadCheckpoint;
const exportSummary = require("./export_summary").exportSummary;
const reconcileSchedule = require("./reconcile_schedule").reconcileSchedule;
const verifyDigest = require("./verify_digest").verifyDigest;
const pruneIndex = require("./prune_index").pruneIndex;
const exportSnapshot = require("./export_snapshot").exportSnapshot;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/scoreRisk", route(scoreRisk));
app.post("/annotateThreshold", route(annotateThreshold));
app.post("/loadCheckpoint", route(loadCheckpoint));
app.post("/exportSummary/:id", route(exportSummary));
app.post("/reconcileSchedule", route(reconcileSchedule));
app.post("/verifyDigest", route(verifyDigest));
app.post("/pruneIndex", route(pruneIndex));
app.post("/exportSnapshot", route(exportSnapshot));

app.listen(3000, "0.0.0.0");
