const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const requestApproval = require("./approval_request").requestApproval;
const renderHeader = require("./render_header").renderHeader;
const normalizeLedger = require("./normalize_ledger").normalizeLedger;
const collectCanary = require("./collect_canary").collectCanary;
const buildReport = require("./build_report").buildReport;
const formatRelease = require("./format_release").formatRelease;
const exportApproval = require("./export_approval").exportApproval;
const enrichReceipt = require("./enrich_receipt").enrichReceipt;

const limiter = rateLimit({ windowMs: 60000, limit: 3000, standardHeaders: "draft-8", legacyHeaders: false });
const sameSite = (req, res, next) => {
  const foreign = req.get("Sec-Fetch-Site") === "cross-site";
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

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/requestApproval").post(requestApproval);
app.route("/renderHeader").post(renderHeader);
app.route("/normalizeLedger").post(normalizeLedger);
app.route("/collectCanary").post(collectCanary);
app.route("/buildReport").post(buildReport);
app.route("/formatRelease").post(formatRelease);
app.route("/exportApproval").post(exportApproval);
app.route("/enrichReceipt").post(enrichReceipt);

app.listen(3000, "0.0.0.0");
