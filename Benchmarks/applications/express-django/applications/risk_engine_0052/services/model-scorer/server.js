const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const applyModel = require("./model_apply").applyModel;
const buildThreshold = require("./build_threshold").buildThreshold;
const mergeReport = require("./merge_report").mergeReport;
const summarizeSchedule = require("./summarize_schedule").summarizeSchedule;
const buildRoster = require("./build_roster").buildRoster;
const mergeThreshold = require("./merge_threshold").mergeThreshold;
const auditRoster = require("./audit_roster").auditRoster;
const archiveLedger = require("./archive_ledger").archiveLedger;

const limiter = rateLimit({ windowMs: 60000, limit: 3000, standardHeaders: "draft-8", legacyHeaders: false });
const sameSite = (req, res, next) => {
  const site = req.get("Sec-Fetch-Site");
  const origin = req.get("Origin");
  const host = req.get("Host");
  const foreign = site ? site === "cross-site" : Boolean(origin) && origin !== `https://${host}` && origin !== `http://${host}`;
  if (foreign && req.method !== "GET" && req.method !== "HEAD") {
    res.status(403).json({ error: "cross-site request refused" });
    return;
  }
  next();
};

const app = express();
app.use(limiter);
app.use(sameSite);
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/applyModel", express.Router({ mergeParams: true }).post("/", applyModel));
app.use("/buildThreshold", express.Router({ mergeParams: true }).post("/", buildThreshold));
app.use("/mergeReport", express.Router({ mergeParams: true }).post("/", mergeReport));
app.use("/summarizeSchedule", express.Router({ mergeParams: true }).post("/", summarizeSchedule));
app.use("/buildRoster", express.Router({ mergeParams: true }).post("/", buildRoster));
app.use("/mergeThreshold", express.Router({ mergeParams: true }).post("/", mergeThreshold));
app.use("/auditRoster", express.Router({ mergeParams: true }).post("/", auditRoster));
app.use("/archiveLedger", express.Router({ mergeParams: true }).post("/", archiveLedger));

app.listen(3000, "0.0.0.0");
