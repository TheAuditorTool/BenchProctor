const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const provisionTenant = require("./tenant_provision").provisionTenant;
const annotateRoster = require("./annotate_roster").annotateRoster;
const archiveLedger = require("./archive_ledger").archiveLedger;
const compactDigest = require("./compact_digest").compactDigest;
const enrichThreshold = require("./enrich_threshold").enrichThreshold;
const mergeSummary = require("./merge_summary").mergeSummary;
const auditIndex = require("./audit_index").auditIndex;
const verifyRecord = require("./verify_record").verifyRecord;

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
app.use("/provisionTenant", express.Router({ mergeParams: true }).post("/", route(provisionTenant)));
app.use("/annotateRoster", express.Router({ mergeParams: true }).post("/", route(annotateRoster)));
app.use("/archiveLedger", express.Router({ mergeParams: true }).post("/", route(archiveLedger)));
app.use("/compactDigest", express.Router({ mergeParams: true }).post("/", route(compactDigest)));
app.use("/enrichThreshold", express.Router({ mergeParams: true }).post("/", route(enrichThreshold)));
app.use("/mergeSummary/:id", express.Router({ mergeParams: true }).post("/", route(mergeSummary)));
app.use("/auditIndex", express.Router({ mergeParams: true }).post("/", route(auditIndex)));
app.use("/verifyRecord", express.Router({ mergeParams: true }).post("/", route(verifyRecord)));

app.listen(3000, "0.0.0.0");
