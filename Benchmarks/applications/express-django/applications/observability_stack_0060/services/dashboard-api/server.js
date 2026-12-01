const express = require("express");
const session = require("express-session");
const multer = require("multer");

const queryDashboard = require("./dashboard_query").queryDashboard;
const resolveReceipt = require("./resolve_receipt").resolveReceipt;
const normalizeMetric = require("./normalize_metric").normalizeMetric;
const verifyAlert = require("./verify_alert").verifyAlert;
const buildDigest = require("./build_digest").buildDigest;
const publishSummary = require("./publish_summary").publishSummary;
const formatTrace = require("./format_trace").formatTrace;
const mergeReceipt = require("./merge_receipt").mergeReceipt;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/queryDashboard", queryDashboard);
app.post("/resolveReceipt", resolveReceipt);
app.post("/normalizeMetric", normalizeMetric);
app.post("/verifyAlert", verifyAlert);
app.post("/buildDigest", buildDigest);
app.post("/publishSummary", publishSummary);
app.post("/formatTrace/:id", formatTrace);
app.post("/mergeReceipt", mergeReceipt);

app.listen(3000, "0.0.0.0");
