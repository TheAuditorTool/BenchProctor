const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const computeTax = require("./tax_rate").computeTax;
const archiveBatch = require("./archive_batch").archiveBatch;
const auditBatch = require("./audit_batch").auditBatch;
const archiveConfig = require("./archive_config").archiveConfig;
const formatRecord = require("./format_record").formatRecord;
const normalizeRoster = require("./normalize_roster").normalizeRoster;
const collectPolicy = require("./collect_policy").collectPolicy;
const auditPolicy = require("./audit_policy").auditPolicy;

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
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/computeTax", route(computeTax));
app.post("/archiveBatch", route(archiveBatch));
app.post("/auditBatch", route(auditBatch));
app.post("/archiveConfig", route(archiveConfig));
app.post("/formatRecord", route(formatRecord));
app.post("/normalizeRoster", route(normalizeRoster));
app.post("/collectPolicy/:id", route(collectPolicy));
app.post("/auditPolicy", route(auditPolicy));

app.listen(3000, "0.0.0.0");
