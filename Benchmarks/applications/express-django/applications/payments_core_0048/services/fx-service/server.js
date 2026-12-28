const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const convertFx = require("./fx_convert").convertFx;
const summarizeRecord = require("./summarize_record").summarizeRecord;
const verifyManifest = require("./verify_manifest").verifyManifest;
const validatePolicy = require("./validate_policy").validatePolicy;
const auditCheckpoint = require("./audit_checkpoint").auditCheckpoint;
const enrichMandate = require("./enrich_mandate").enrichMandate;
const summarizeHeader = require("./summarize_header").summarizeHeader;
const reconcileReport = require("./reconcile_report").reconcileReport;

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
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/convertFx").post(convertFx);
app.route("/summarizeRecord").post(summarizeRecord);
app.route("/verifyManifest").post(verifyManifest);
app.route("/validatePolicy").post(validatePolicy);
app.route("/auditCheckpoint").post(auditCheckpoint);
app.route("/enrichMandate").post(enrichMandate);
app.route("/summarizeHeader").post(summarizeHeader);
app.route("/reconcileReport").post(reconcileReport);

app.listen(3000, "0.0.0.0");
