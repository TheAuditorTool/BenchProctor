const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const schedulePayout = require("./payout_schedule").schedulePayout;
const publishSchedule = require("./publish_schedule").publishSchedule;
const pruneSnapshot = require("./prune_snapshot").pruneSnapshot;
const rotateHeader = require("./rotate_header").rotateHeader;
const formatWindow = require("./format_window").formatWindow;
const verifyDigest = require("./verify_digest").verifyDigest;
const reconcileRecord = require("./reconcile_record").reconcileRecord;
const collectReceipt = require("./collect_receipt").collectReceipt;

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/schedulePayout", route(schedulePayout));
app.post("/publishSchedule", route(publishSchedule));
app.post("/pruneSnapshot", route(pruneSnapshot));
app.post("/rotateHeader", route(rotateHeader));
app.post("/formatWindow", route(formatWindow));
app.post("/verifyDigest", route(verifyDigest));
app.post("/reconcileRecord", route(reconcileRecord));
app.post("/collectReceipt", route(collectReceipt));

app.listen(3000, "0.0.0.0");
