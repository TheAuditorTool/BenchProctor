const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");

const pollTracking = require("./tracking_poll").pollTracking;
const normalizeLedger = require("./normalize_ledger").normalizeLedger;
const resolveManifest = require("./resolve_manifest").resolveManifest;
const renderThreshold = require("./render_threshold").renderThreshold;
const pruneBundle = require("./prune_bundle").pruneBundle;
const archiveSummary = require("./archive_summary").archiveSummary;
const resolveLedger = require("./resolve_ledger").resolveLedger;
const archivePolicy = require("./archive_policy").archivePolicy;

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/pollTracking", route(pollTracking));
app.post("/normalizeLedger", route(normalizeLedger));
app.post("/resolveManifest", route(resolveManifest));
app.post("/renderThreshold", route(renderThreshold));
app.post("/pruneBundle", route(pruneBundle));
app.post("/archiveSummary", route(archiveSummary));
app.post("/resolveLedger", route(resolveLedger));
app.post("/archivePolicy", route(archivePolicy));

app.listen(3000, "0.0.0.0");
