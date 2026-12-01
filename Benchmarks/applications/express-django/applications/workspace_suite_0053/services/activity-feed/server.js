const express = require("express");
const session = require("express-session");
const multer = require("multer");

const streamActivity = require("./activity_stream").streamActivity;
const auditReport = require("./audit_report").auditReport;
const compactRecord = require("./compact_record").compactRecord;
const normalizePolicy = require("./normalize_policy").normalizePolicy;
const rotateRecord = require("./rotate_record").rotateRecord;
const loadLedger = require("./load_ledger").loadLedger;
const reconcileThreshold = require("./reconcile_threshold").reconcileThreshold;
const formatMembership = require("./format_membership").formatMembership;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/streamActivity", streamActivity);
app.post("/auditReport", auditReport);
app.post("/compactRecord", compactRecord);
app.post("/normalizePolicy", normalizePolicy);
app.post("/rotateRecord", rotateRecord);
app.post("/loadLedger", loadLedger);
app.post("/reconcileThreshold", reconcileThreshold);
app.post("/formatMembership", formatMembership);

app.listen(3000, "0.0.0.0");
