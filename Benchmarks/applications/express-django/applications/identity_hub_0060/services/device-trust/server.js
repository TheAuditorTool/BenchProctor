const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");

const enrollDevice = require("./device_enroll").enrollDevice;
const validateThreshold = require("./validate_threshold").validateThreshold;
const renderReceipt = require("./render_receipt").renderReceipt;
const reconcileDigest = require("./reconcile_digest").reconcileDigest;
const auditDigest = require("./audit_digest").auditDigest;
const exportDevice = require("./export_device").exportDevice;
const summarizeRecord = require("./summarize_record").summarizeRecord;
const summarizeConsent = require("./summarize_consent").summarizeConsent;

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/enrollDevice").post(enrollDevice);
app.route("/validateThreshold/:id").post(validateThreshold);
app.route("/renderReceipt").post(renderReceipt);
app.route("/reconcileDigest").post(reconcileDigest);
app.route("/auditDigest").post(auditDigest);
app.route("/exportDevice").post(exportDevice);
app.route("/summarizeRecord").post(summarizeRecord);
app.route("/summarizeConsent").post(summarizeConsent);

app.listen(3000, "0.0.0.0");
