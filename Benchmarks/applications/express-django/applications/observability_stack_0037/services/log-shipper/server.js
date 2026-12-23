const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const shipLog = require("./log_ship").shipLog;
const pruneSummary = require("./prune_summary").pruneSummary;
const pruneRecord = require("./prune_record").pruneRecord;
const buildReceipt = require("./build_receipt").buildReceipt;
const reconcileLedger = require("./reconcile_ledger").reconcileLedger;
const summarizeThreshold = require("./summarize_threshold").summarizeThreshold;
const collectMetric = require("./collect_metric").collectMetric;
const auditReceipt = require("./audit_receipt").auditReceipt;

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
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/shipLog", handler: route(shipLog) },
  { path: "/pruneSummary", handler: route(pruneSummary) },
  { path: "/pruneRecord", handler: route(pruneRecord) },
  { path: "/buildReceipt/:id", handler: route(buildReceipt) },
  { path: "/reconcileLedger", handler: route(reconcileLedger) },
  { path: "/summarizeThreshold", handler: route(summarizeThreshold) },
  { path: "/collectMetric", handler: route(collectMetric) },
  { path: "/auditReceipt", handler: route(auditReceipt) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
