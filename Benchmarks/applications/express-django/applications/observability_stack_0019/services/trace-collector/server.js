const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const cookieParser = require("cookie-parser");

const collectTrace = require("./trace_collect").collectTrace;
const resolveManifest = require("./resolve_manifest").resolveManifest;
const validateProfile = require("./validate_profile").validateProfile;
const rotateThreshold = require("./rotate_threshold").rotateThreshold;
const loadReceipt = require("./load_receipt").loadReceipt;
const normalizeHeader = require("./normalize_header").normalizeHeader;
const resolveDigest = require("./resolve_digest").resolveDigest;
const formatTrace = require("./format_trace").formatTrace;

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/collectTrace").post(route(collectTrace));
app.route("/resolveManifest").post(route(resolveManifest));
app.route("/validateProfile").post(route(validateProfile));
app.route("/rotateThreshold").post(route(rotateThreshold));
app.route("/loadReceipt").post(route(loadReceipt));
app.route("/normalizeHeader").post(route(normalizeHeader));
app.route("/resolveDigest").post(route(resolveDigest));
app.route("/formatTrace").post(route(formatTrace));

app.listen(3000, "0.0.0.0");
