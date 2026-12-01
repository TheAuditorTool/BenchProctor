const express = require("express");
const session = require("express-session");

const manageSubscription = require("./subscription_manage").manageSubscription;
const resolveMessage = require("./resolve_message").resolveMessage;
const rotateRecord = require("./rotate_record").rotateRecord;
const enrichSchedule = require("./enrich_schedule").enrichSchedule;
const enrichDigest = require("./enrich_digest").enrichDigest;
const validateManifest = require("./validate_manifest").validateManifest;
const exportReport = require("./export_report").exportReport;
const publishRecord = require("./publish_record").publishRecord;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/manageSubscription", route(manageSubscription));
app.post("/resolveMessage", route(resolveMessage));
app.post("/rotateRecord", route(rotateRecord));
app.post("/enrichSchedule", route(enrichSchedule));
app.post("/enrichDigest", route(enrichDigest));
app.post("/validateManifest", route(validateManifest));
app.post("/exportReport", route(exportReport));
app.post("/publishRecord", route(publishRecord));

app.listen(3000, "0.0.0.0");
