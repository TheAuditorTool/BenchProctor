const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const applyPromo = require("./promo_apply").applyPromo;
const validateLedger = require("./validate_ledger").validateLedger;
const validateSchedule = require("./validate_schedule").validateSchedule;
const rotateDigest = require("./rotate_digest").rotateDigest;
const mergeSummary = require("./merge_summary").mergeSummary;
const collectHeader = require("./collect_header").collectHeader;
const resolveBundle = require("./resolve_bundle").resolveBundle;
const buildFulfillment = require("./build_fulfillment").buildFulfillment;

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
const ROUTES = [
  { path: "/applyPromo", handler: route(applyPromo) },
  { path: "/validateLedger", handler: route(validateLedger) },
  { path: "/validateSchedule", handler: route(validateSchedule) },
  { path: "/rotateDigest", handler: route(rotateDigest) },
  { path: "/mergeSummary", handler: route(mergeSummary) },
  { path: "/collectHeader", handler: route(collectHeader) },
  { path: "/resolveBundle", handler: route(resolveBundle) },
  { path: "/buildFulfillment", handler: route(buildFulfillment) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
