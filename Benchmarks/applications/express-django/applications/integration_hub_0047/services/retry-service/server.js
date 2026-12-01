const express = require("express");
const session = require("express-session");

const queueRetry = require("./retry_queue").queueRetry;
const resolveProfile = require("./resolve_profile").resolveProfile;
const archiveSchedule = require("./archive_schedule").archiveSchedule;
const reconcileConnector = require("./reconcile_connector").reconcileConnector;
const buildConnector = require("./build_connector").buildConnector;
const compactSchedule = require("./compact_schedule").compactSchedule;
const validatePartner = require("./validate_partner").validatePartner;
const verifySummary = require("./verify_summary").verifySummary;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/queueRetry", route(queueRetry));
app.post("/resolveProfile", route(resolveProfile));
app.post("/archiveSchedule", route(archiveSchedule));
app.post("/reconcileConnector", route(reconcileConnector));
app.post("/buildConnector", route(buildConnector));
app.post("/compactSchedule", route(compactSchedule));
app.post("/validatePartner", route(validatePartner));
app.post("/verifySummary", route(verifySummary));

app.listen(3000, "0.0.0.0");
