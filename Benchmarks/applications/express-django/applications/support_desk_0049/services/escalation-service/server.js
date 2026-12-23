const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const raiseEscalation = require("./escalation_raise").raiseEscalation;
const compactThreshold = require("./compact_threshold").compactThreshold;
const loadHeader = require("./load_header").loadHeader;
const auditHeader = require("./audit_header").auditHeader;
const loadBatch = require("./load_batch").loadBatch;
const verifyPolicy = require("./verify_policy").verifyPolicy;
const validateSummary = require("./validate_summary").validateSummary;
const reconcileSurvey = require("./reconcile_survey").reconcileSurvey;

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
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/raiseEscalation", handler: route(raiseEscalation) },
  { path: "/compactThreshold", handler: route(compactThreshold) },
  { path: "/loadHeader", handler: route(loadHeader) },
  { path: "/auditHeader", handler: route(auditHeader) },
  { path: "/loadBatch", handler: route(loadBatch) },
  { path: "/verifyPolicy", handler: route(verifyPolicy) },
  { path: "/validateSummary", handler: route(validateSummary) },
  { path: "/reconcileSurvey", handler: route(reconcileSurvey) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
