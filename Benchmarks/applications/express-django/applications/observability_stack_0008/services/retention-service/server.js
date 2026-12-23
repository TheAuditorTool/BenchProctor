const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const sweepRetention = require("./retention_sweep").sweepRetention;
const pruneSummary = require("./prune_summary").pruneSummary;
const enrichReport = require("./enrich_report").enrichReport;
const collectSchedule = require("./collect_schedule").collectSchedule;
const annotateAlert = require("./annotate_alert").annotateAlert;
const verifyReceipt = require("./verify_receipt").verifyReceipt;
const publishSample = require("./publish_sample").publishSample;
const pruneBundle = require("./prune_bundle").pruneBundle;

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
app.post("/sweepRetention", sweepRetention);
app.post("/pruneSummary", pruneSummary);
app.post("/enrichReport", enrichReport);
app.post("/collectSchedule", collectSchedule);
app.post("/annotateAlert", annotateAlert);
app.post("/verifyReceipt", verifyReceipt);
app.post("/publishSample", publishSample);
app.post("/pruneBundle", pruneBundle);

app.listen(3000, "0.0.0.0");
