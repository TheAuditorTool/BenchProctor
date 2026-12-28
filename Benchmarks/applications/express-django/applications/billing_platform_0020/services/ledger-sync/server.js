const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const postLedgerEntry = require("./ledger_post").postLedgerEntry;
const compactSnapshot = require("./compact_snapshot").compactSnapshot;
const compactHeader = require("./compact_header").compactHeader;
const reconcileSummary = require("./reconcile_summary").reconcileSummary;
const verifyReport = require("./verify_report").verifyReport;
const fetchCharge = require("./fetch_charge").fetchCharge;
const fetchThreshold = require("./fetch_threshold").fetchThreshold;
const collectReport = require("./collect_report").collectReport;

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

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/postLedgerEntry", handler: route(postLedgerEntry) },
  { path: "/compactSnapshot", handler: route(compactSnapshot) },
  { path: "/compactHeader", handler: route(compactHeader) },
  { path: "/reconcileSummary", handler: route(reconcileSummary) },
  { path: "/verifyReport", handler: route(verifyReport) },
  { path: "/fetchCharge", handler: route(fetchCharge) },
  { path: "/fetchThreshold", handler: route(fetchThreshold) },
  { path: "/collectReport", handler: route(collectReport) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
