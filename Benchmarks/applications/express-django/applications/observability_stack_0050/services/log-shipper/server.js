const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");

const shipLog = require("./log_ship").shipLog;
const pruneRoster = require("./prune_roster").pruneRoster;
const collectWindow = require("./collect_window").collectWindow;
const reconcileThreshold = require("./reconcile_threshold").reconcileThreshold;
const auditCheckpoint = require("./audit_checkpoint").auditCheckpoint;
const annotateManifest = require("./annotate_manifest").annotateManifest;
const reconcileRecord = require("./reconcile_record").reconcileRecord;
const enrichReceipt = require("./enrich_receipt").enrichReceipt;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/shipLog", shipLog);
app.post("/pruneRoster", pruneRoster);
app.post("/collectWindow", collectWindow);
app.post("/reconcileThreshold", reconcileThreshold);
app.post("/auditCheckpoint", auditCheckpoint);
app.post("/annotateManifest", annotateManifest);
app.post("/reconcileRecord", reconcileRecord);
app.post("/enrichReceipt", enrichReceipt);

app.listen(3000, "0.0.0.0");
