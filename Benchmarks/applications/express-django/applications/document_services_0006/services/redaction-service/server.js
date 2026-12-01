const express = require("express");
const session = require("express-session");

const applyRedaction = require("./redaction_apply").applyRedaction;
const renderManifest = require("./render_manifest").renderManifest;
const archiveAttachment = require("./archive_attachment").archiveAttachment;
const formatReport = require("./format_report").formatReport;
const enrichPolicy = require("./enrich_policy").enrichPolicy;
const normalizeRoster = require("./normalize_roster").normalizeRoster;
const reconcileRedaction = require("./reconcile_redaction").reconcileRedaction;
const annotateSchedule = require("./annotate_schedule").annotateSchedule;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/applyRedaction", route(applyRedaction));
app.post("/renderManifest", route(renderManifest));
app.post("/archiveAttachment", route(archiveAttachment));
app.post("/formatReport", route(formatReport));
app.post("/enrichPolicy", route(enrichPolicy));
app.post("/normalizeRoster", route(normalizeRoster));
app.post("/reconcileRedaction", route(reconcileRedaction));
app.post("/annotateSchedule", route(annotateSchedule));

app.listen(3000, "0.0.0.0");
