const express = require("express");
const session = require("express-session");
const multer = require("multer");

const collectTrace = require("./trace_collect").collectTrace;
const mergeManifest = require("./merge_manifest").mergeManifest;
const formatRecord = require("./format_record").formatRecord;
const collectAlert = require("./collect_alert").collectAlert;
const publishWindow = require("./publish_window").publishWindow;
const pruneDigest = require("./prune_digest").pruneDigest;
const publishSummary = require("./publish_summary").publishSummary;
const reconcileCheckpoint = require("./reconcile_checkpoint").reconcileCheckpoint;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/collectTrace/:id", route(collectTrace));
app.post("/mergeManifest", route(mergeManifest));
app.post("/formatRecord", route(formatRecord));
app.post("/collectAlert", route(collectAlert));
app.post("/publishWindow", route(publishWindow));
app.post("/pruneDigest", route(pruneDigest));
app.post("/publishSummary", route(publishSummary));
app.post("/reconcileCheckpoint", route(reconcileCheckpoint));

app.listen(3000, "0.0.0.0");
