const express = require("express");
const session = require("express-session");
const multer = require("multer");

const rolloutConfig = require("./config_rollout").rolloutConfig;
const loadWindow = require("./load_window").loadWindow;
const reconcileManifest = require("./reconcile_manifest").reconcileManifest;
const fetchBatch = require("./fetch_batch").fetchBatch;
const formatReport = require("./format_report").formatReport;
const summarizeThreshold = require("./summarize_threshold").summarizeThreshold;
const renderSchedule = require("./render_schedule").renderSchedule;
const mergeManifest = require("./merge_manifest").mergeManifest;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/rolloutConfig").post(rolloutConfig);
app.route("/loadWindow").post(loadWindow);
app.route("/reconcileManifest").post(reconcileManifest);
app.route("/fetchBatch").post(fetchBatch);
app.route("/formatReport").post(formatReport);
app.route("/summarizeThreshold").post(summarizeThreshold);
app.route("/renderSchedule").post(renderSchedule);
app.route("/mergeManifest").post(mergeManifest);

app.listen(3000, "0.0.0.0");
