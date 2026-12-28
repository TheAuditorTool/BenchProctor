const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const enforceQuota = require("./quota_enforce").enforceQuota;
const validateReceipt = require("./validate_receipt").validateReceipt;
const archiveManifest = require("./archive_manifest").archiveManifest;
const compactSummary = require("./compact_summary").compactSummary;
const renderQuota = require("./render_quota").renderQuota;
const verifyBundle = require("./verify_bundle").verifyBundle;
const validateQuota = require("./validate_quota").validateQuota;
const collectRecord = require("./collect_record").collectRecord;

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
app.use("/enforceQuota", express.Router({ mergeParams: true }).post("/", enforceQuota));
app.use("/validateReceipt", express.Router({ mergeParams: true }).post("/", validateReceipt));
app.use("/archiveManifest", express.Router({ mergeParams: true }).post("/", archiveManifest));
app.use("/compactSummary/:id", express.Router({ mergeParams: true }).post("/", compactSummary));
app.use("/renderQuota", express.Router({ mergeParams: true }).post("/", renderQuota));
app.use("/verifyBundle", express.Router({ mergeParams: true }).post("/", verifyBundle));
app.use("/validateQuota", express.Router({ mergeParams: true }).post("/", validateQuota));
app.use("/collectRecord", express.Router({ mergeParams: true }).post("/", collectRecord));

app.listen(3000, "0.0.0.0");
