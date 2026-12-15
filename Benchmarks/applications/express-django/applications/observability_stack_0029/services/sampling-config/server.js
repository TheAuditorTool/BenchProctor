const express = require("express");
const session = require("express-session");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const configureSample = require("./sample_config").configureSample;
const auditMetric = require("./audit_metric").auditMetric;
const fetchDigest = require("./fetch_digest").fetchDigest;
const validateThreshold = require("./validate_threshold").validateThreshold;
const rotateBatch = require("./rotate_batch").rotateBatch;
const fetchThreshold = require("./fetch_threshold").fetchThreshold;
const resolveConfig = require("./resolve_config").resolveConfig;
const normalizeRecord = require("./normalize_record").normalizeRecord;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/configureSample", handler: configureSample },
  { path: "/auditMetric", handler: auditMetric },
  { path: "/fetchDigest", handler: fetchDigest },
  { path: "/validateThreshold", handler: validateThreshold },
  { path: "/rotateBatch", handler: rotateBatch },
  { path: "/fetchThreshold", handler: fetchThreshold },
  { path: "/resolveConfig", handler: resolveConfig },
  { path: "/normalizeRecord", handler: normalizeRecord },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
