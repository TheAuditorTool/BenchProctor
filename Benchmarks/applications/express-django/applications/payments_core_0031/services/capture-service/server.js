const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const settleCapture = require("./capture_settle").settleCapture;
const enrichDispute = require("./enrich_dispute").enrichDispute;
const validateHeader = require("./validate_header").validateHeader;
const normalizeProfile = require("./normalize_profile").normalizeProfile;
const auditCheckpoint = require("./audit_checkpoint").auditCheckpoint;
const reconcileRecord = require("./reconcile_record").reconcileRecord;
const rotateRoster = require("./rotate_roster").rotateRoster;
const compactSchedule = require("./compact_schedule").compactSchedule;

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
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/settleCapture", settleCapture);
app.post("/enrichDispute", enrichDispute);
app.post("/validateHeader", validateHeader);
app.post("/normalizeProfile", normalizeProfile);
app.post("/auditCheckpoint", auditCheckpoint);
app.post("/reconcileRecord", reconcileRecord);
app.post("/rotateRoster", rotateRoster);
app.post("/compactSchedule", compactSchedule);

app.listen(3000, "0.0.0.0");
