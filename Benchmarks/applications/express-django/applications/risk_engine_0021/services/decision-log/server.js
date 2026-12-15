const express = require("express");
const session = require("express-session");

const recordDecision = require("./decision_record").recordDecision;
const verifySummary = require("./verify_summary").verifySummary;
const normalizeCase = require("./normalize_case").normalizeCase;
const verifyReport = require("./verify_report").verifyReport;
const summarizeManifest = require("./summarize_manifest").summarizeManifest;
const exportProfile = require("./export_profile").exportProfile;
const resolveReceipt = require("./resolve_receipt").resolveReceipt;
const enrichPolicy = require("./enrich_policy").enrichPolicy;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/recordDecision").post(route(recordDecision));
app.route("/verifySummary").post(route(verifySummary));
app.route("/normalizeCase").post(route(normalizeCase));
app.route("/verifyReport").post(route(verifyReport));
app.route("/summarizeManifest").post(route(summarizeManifest));
app.route("/exportProfile").post(route(exportProfile));
app.route("/resolveReceipt").post(route(resolveReceipt));
app.route("/enrichPolicy").post(route(enrichPolicy));

app.listen(3000, "0.0.0.0");
