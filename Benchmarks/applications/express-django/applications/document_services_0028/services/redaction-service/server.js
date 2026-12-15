const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");

const applyRedaction = require("./redaction_apply").applyRedaction;
const validateRedaction = require("./validate_redaction").validateRedaction;
const verifyReport = require("./verify_report").verifyReport;
const formatBatch = require("./format_batch").formatBatch;
const exportSnapshot = require("./export_snapshot").exportSnapshot;
const enrichSchedule = require("./enrich_schedule").enrichSchedule;
const pruneProfile = require("./prune_profile").pruneProfile;
const reconcileLedger = require("./reconcile_ledger").reconcileLedger;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/applyRedaction", route(applyRedaction));
app.post("/validateRedaction", route(validateRedaction));
app.post("/verifyReport", route(verifyReport));
app.post("/formatBatch", route(formatBatch));
app.post("/exportSnapshot/:id", route(exportSnapshot));
app.post("/enrichSchedule", route(enrichSchedule));
app.post("/pruneProfile", route(pruneProfile));
app.post("/reconcileLedger/:id", route(reconcileLedger));

app.listen(3000, "0.0.0.0");
