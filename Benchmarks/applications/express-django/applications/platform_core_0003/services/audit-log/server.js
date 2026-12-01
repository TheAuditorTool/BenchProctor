const express = require("express");
const session = require("express-session");

const appendAudit = require("./audit_append").appendAudit;
const loadLedger = require("./load_ledger").loadLedger;
const enrichLedger = require("./enrich_ledger").enrichLedger;
const compactReport = require("./compact_report").compactReport;
const loadPolicy = require("./load_policy").loadPolicy;
const loadThreshold = require("./load_threshold").loadThreshold;
const enrichSnapshot = require("./enrich_snapshot").enrichSnapshot;
const formatThreshold = require("./format_threshold").formatThreshold;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/appendAudit", appendAudit);
app.post("/loadLedger", loadLedger);
app.post("/enrichLedger", enrichLedger);
app.post("/compactReport", compactReport);
app.post("/loadPolicy", loadPolicy);
app.post("/loadThreshold", loadThreshold);
app.post("/enrichSnapshot", enrichSnapshot);
app.post("/formatThreshold", formatThreshold);

app.listen(3000, "0.0.0.0");
