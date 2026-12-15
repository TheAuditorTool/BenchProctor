const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");

const evaluateRule = require("./rule_evaluate").evaluateRule;
const pruneSchedule = require("./prune_schedule").pruneSchedule;
const normalizeCheckpoint = require("./normalize_checkpoint").normalizeCheckpoint;
const validateBundle = require("./validate_bundle").validateBundle;
const normalizeLedger = require("./normalize_ledger").normalizeLedger;
const rotateCheckpoint = require("./rotate_checkpoint").rotateCheckpoint;
const pruneReport = require("./prune_report").pruneReport;
const enrichRecord = require("./enrich_record").enrichRecord;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/evaluateRule", express.Router({ mergeParams: true }).post("/", route(evaluateRule)));
app.use("/pruneSchedule", express.Router({ mergeParams: true }).post("/", route(pruneSchedule)));
app.use("/normalizeCheckpoint", express.Router({ mergeParams: true }).post("/", route(normalizeCheckpoint)));
app.use("/validateBundle", express.Router({ mergeParams: true }).post("/", route(validateBundle)));
app.use("/normalizeLedger", express.Router({ mergeParams: true }).post("/", route(normalizeLedger)));
app.use("/rotateCheckpoint", express.Router({ mergeParams: true }).post("/", route(rotateCheckpoint)));
app.use("/pruneReport", express.Router({ mergeParams: true }).post("/", route(pruneReport)));
app.use("/enrichRecord", express.Router({ mergeParams: true }).post("/", route(enrichRecord)));

app.listen(3000, "0.0.0.0");
