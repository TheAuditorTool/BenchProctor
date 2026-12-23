const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");

const requestSignature = require("./signature_request").requestSignature;
const formatRoster = require("./format_roster").formatRoster;
const normalizeHeader = require("./normalize_header").normalizeHeader;
const validateBundle = require("./validate_bundle").validateBundle;
const enrichReceipt = require("./enrich_receipt").enrichReceipt;
const mergeConversion = require("./merge_conversion").mergeConversion;
const validateRoster = require("./validate_roster").validateRoster;
const mergeAttachment = require("./merge_attachment").mergeAttachment;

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/requestSignature").post(requestSignature);
app.route("/formatRoster").post(formatRoster);
app.route("/normalizeHeader").post(normalizeHeader);
app.route("/validateBundle").post(validateBundle);
app.route("/enrichReceipt").post(enrichReceipt);
app.route("/mergeConversion").post(mergeConversion);
app.route("/validateRoster").post(validateRoster);
app.route("/mergeAttachment").post(mergeAttachment);

app.listen(3000, "0.0.0.0");
