const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");

const capturePayment = require("./payment_capture").capturePayment;
const reconcileDigest = require("./reconcile_digest").reconcileDigest;
const normalizeReceipt = require("./normalize_receipt").normalizeReceipt;
const collectThreshold = require("./collect_threshold").collectThreshold;
const collectManifest = require("./collect_manifest").collectManifest;
const normalizeRoster = require("./normalize_roster").normalizeRoster;
const rotateIndex = require("./rotate_index").rotateIndex;
const annotateBatch = require("./annotate_batch").annotateBatch;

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/capturePayment", capturePayment);
app.post("/reconcileDigest", reconcileDigest);
app.post("/normalizeReceipt/:id", normalizeReceipt);
app.post("/collectThreshold", collectThreshold);
app.post("/collectManifest", collectManifest);
app.post("/normalizeRoster", normalizeRoster);
app.post("/rotateIndex", rotateIndex);
app.post("/annotateBatch", annotateBatch);

app.listen(3000, "0.0.0.0");
