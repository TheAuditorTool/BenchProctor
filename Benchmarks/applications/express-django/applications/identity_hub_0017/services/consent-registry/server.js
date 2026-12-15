const express = require("express");
const session = require("express-session");
const multer = require("multer");

const recordConsent = require("./consent_record").recordConsent;
const reconcileConsent = require("./reconcile_consent").reconcileConsent;
const annotateConsent = require("./annotate_consent").annotateConsent;
const archiveWindow = require("./archive_window").archiveWindow;
const auditConfig = require("./audit_config").auditConfig;
const enrichPolicy = require("./enrich_policy").enrichPolicy;
const formatProfile = require("./format_profile").formatProfile;
const formatReport = require("./format_report").formatReport;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/recordConsent").post(recordConsent);
app.route("/reconcileConsent").post(reconcileConsent);
app.route("/annotateConsent").post(annotateConsent);
app.route("/archiveWindow").post(archiveWindow);
app.route("/auditConfig").post(auditConfig);
app.route("/enrichPolicy").post(enrichPolicy);
app.route("/formatProfile").post(formatProfile);
app.route("/formatReport").post(formatReport);

app.listen(3000, "0.0.0.0");
