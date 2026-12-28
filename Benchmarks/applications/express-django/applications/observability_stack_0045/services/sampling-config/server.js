const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const configureSample = require("./sample_config").configureSample;
const enrichReport = require("./enrich_report").enrichReport;
const auditAlert = require("./audit_alert").auditAlert;
const archivePolicy = require("./archive_policy").archivePolicy;
const annotateManifest = require("./annotate_manifest").annotateManifest;
const compactAlert = require("./compact_alert").compactAlert;
const normalizeThreshold = require("./normalize_threshold").normalizeThreshold;
const rotateBundle = require("./rotate_bundle").rotateBundle;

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
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/configureSample", route(configureSample));
app.post("/enrichReport", route(enrichReport));
app.post("/auditAlert", route(auditAlert));
app.post("/archivePolicy", route(archivePolicy));
app.post("/annotateManifest", route(annotateManifest));
app.post("/compactAlert", route(compactAlert));
app.post("/normalizeThreshold", route(normalizeThreshold));
app.post("/rotateBundle", route(rotateBundle));

app.listen(3000, "0.0.0.0");
