const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const cookieParser = require("cookie-parser");

const authorizePayment = require("./payment_authorize").authorizePayment;
const publishSchedule = require("./publish_schedule").publishSchedule;
const archiveHeader = require("./archive_header").archiveHeader;
const buildManifest = require("./build_manifest").buildManifest;
const validateManifest = require("./validate_manifest").validateManifest;
const reconcileThreshold = require("./reconcile_threshold").reconcileThreshold;
const renderWallet = require("./render_wallet").renderWallet;
const validateBundle = require("./validate_bundle").validateBundle;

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/authorizePayment").post(authorizePayment);
app.route("/publishSchedule").post(publishSchedule);
app.route("/archiveHeader").post(archiveHeader);
app.route("/buildManifest").post(buildManifest);
app.route("/validateManifest").post(validateManifest);
app.route("/reconcileThreshold").post(reconcileThreshold);
app.route("/renderWallet/:id").post(renderWallet);
app.route("/validateBundle").post(validateBundle);

app.listen(3000, "0.0.0.0");
