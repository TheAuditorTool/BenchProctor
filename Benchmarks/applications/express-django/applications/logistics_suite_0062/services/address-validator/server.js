const express = require("express");
const session = require("express-session");

const validateAddress = require("./address_validate").validateAddress;
const resolveSchedule = require("./resolve_schedule").resolveSchedule;
const reconcileSummary = require("./reconcile_summary").reconcileSummary;
const resolveBatch = require("./resolve_batch").resolveBatch;
const resolveLedger = require("./resolve_ledger").resolveLedger;
const auditConfig = require("./audit_config").auditConfig;
const resolveCarrier = require("./resolve_carrier").resolveCarrier;
const mergeRoster = require("./merge_roster").mergeRoster;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/validateAddress").post(route(validateAddress));
app.route("/resolveSchedule").post(route(resolveSchedule));
app.route("/reconcileSummary").post(route(reconcileSummary));
app.route("/resolveBatch").post(route(resolveBatch));
app.route("/resolveLedger").post(route(resolveLedger));
app.route("/auditConfig").post(route(auditConfig));
app.route("/resolveCarrier").post(route(resolveCarrier));
app.route("/mergeRoster").post(route(mergeRoster));

app.listen(3000, "0.0.0.0");
