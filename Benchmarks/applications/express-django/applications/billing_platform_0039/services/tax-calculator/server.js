const express = require("express");
const session = require("express-session");

const computeTax = require("./tax_rate").computeTax;
const formatBatch = require("./format_batch").formatBatch;
const auditManifest = require("./audit_manifest").auditManifest;
const fetchSummary = require("./fetch_summary").fetchSummary;
const buildHeader = require("./build_header").buildHeader;
const enrichRoster = require("./enrich_roster").enrichRoster;
const resolveRecord = require("./resolve_record").resolveRecord;
const auditDigest = require("./audit_digest").auditDigest;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/computeTax", computeTax);
app.post("/formatBatch", formatBatch);
app.post("/auditManifest", auditManifest);
app.post("/fetchSummary", fetchSummary);
app.post("/buildHeader", buildHeader);
app.post("/enrichRoster", enrichRoster);
app.post("/resolveRecord", resolveRecord);
app.post("/auditDigest", auditDigest);

app.listen(3000, "0.0.0.0");
