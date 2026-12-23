const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const rollDigest = require("./digest_roll").rollDigest;
const publishThreshold = require("./publish_threshold").publishThreshold;
const buildManifest = require("./build_manifest").buildManifest;
const reconcileSubscription = require("./reconcile_subscription").reconcileSubscription;
const auditIndex = require("./audit_index").auditIndex;
const resolveSchedule = require("./resolve_schedule").resolveSchedule;
const loadLedger = require("./load_ledger").loadLedger;
const buildDelivery = require("./build_delivery").buildDelivery;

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/rollDigest/:id").post(rollDigest);
app.route("/publishThreshold").post(publishThreshold);
app.route("/buildManifest").post(buildManifest);
app.route("/reconcileSubscription").post(reconcileSubscription);
app.route("/auditIndex").post(auditIndex);
app.route("/resolveSchedule").post(resolveSchedule);
app.route("/loadLedger").post(loadLedger);
app.route("/buildDelivery").post(buildDelivery);

app.listen(3000, "0.0.0.0");
