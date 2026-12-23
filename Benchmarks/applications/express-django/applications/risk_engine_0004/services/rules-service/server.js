const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");

const evaluateRule = require("./rule_evaluate").evaluateRule;
const annotateDecision = require("./annotate_decision").annotateDecision;
const formatSchedule = require("./format_schedule").formatSchedule;
const resolveCheckpoint = require("./resolve_checkpoint").resolveCheckpoint;
const enrichThreshold = require("./enrich_threshold").enrichThreshold;
const annotateManifest = require("./annotate_manifest").annotateManifest;
const auditBatch = require("./audit_batch").auditBatch;
const compactConfig = require("./compact_config").compactConfig;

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
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/evaluateRule/:id", route(evaluateRule));
app.post("/annotateDecision", route(annotateDecision));
app.post("/formatSchedule", route(formatSchedule));
app.post("/resolveCheckpoint", route(resolveCheckpoint));
app.post("/enrichThreshold", route(enrichThreshold));
app.post("/annotateManifest", route(annotateManifest));
app.post("/auditBatch", route(auditBatch));
app.post("/compactConfig", route(compactConfig));

app.listen(3000, "0.0.0.0");
