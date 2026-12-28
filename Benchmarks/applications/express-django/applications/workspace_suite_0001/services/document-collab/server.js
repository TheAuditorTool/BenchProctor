const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");

const editDocument = require("./document_edit").editDocument;
const annotateHeader = require("./annotate_header").annotateHeader;
const exportRoster = require("./export_roster").exportRoster;
const mergePolicy = require("./merge_policy").mergePolicy;
const fetchThreshold = require("./fetch_threshold").fetchThreshold;
const formatDigest = require("./format_digest").formatDigest;
const normalizeLedger = require("./normalize_ledger").normalizeLedger;
const archiveLedger = require("./archive_ledger").archiveLedger;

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
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/editDocument").post(route(editDocument));
app.route("/annotateHeader").post(route(annotateHeader));
app.route("/exportRoster").post(route(exportRoster));
app.route("/mergePolicy").post(route(mergePolicy));
app.route("/fetchThreshold").post(route(fetchThreshold));
app.route("/formatDigest").post(route(formatDigest));
app.route("/normalizeLedger").post(route(normalizeLedger));
app.route("/archiveLedger").post(route(archiveLedger));

app.listen(3000, "0.0.0.0");
