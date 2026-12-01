const express = require("express");
const session = require("express-session");
const multer = require("multer");

const computeTax = require("./tax_rate").computeTax;
const formatBatch = require("./format_batch").formatBatch;
const auditSummary = require("./audit_summary").auditSummary;
const buildLedger = require("./build_ledger").buildLedger;
const loadStatement = require("./load_statement").loadStatement;
const pruneCharge = require("./prune_charge").pruneCharge;
const pruneDunning = require("./prune_dunning").pruneDunning;
const loadDigest = require("./load_digest").loadDigest;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/computeTax", computeTax);
app.post("/formatBatch/:id", formatBatch);
app.post("/auditSummary", auditSummary);
app.post("/buildLedger", buildLedger);
app.post("/loadStatement", loadStatement);
app.post("/pruneCharge", pruneCharge);
app.post("/pruneDunning", pruneDunning);
app.post("/loadDigest/:id", loadDigest);

app.listen(3000, "0.0.0.0");
