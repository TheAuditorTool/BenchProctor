const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const cookieParser = require("cookie-parser");

const tagTaxonomy = require("./taxonomy_tag").tagTaxonomy;
const enrichLedger = require("./enrich_ledger").enrichLedger;
const formatSummary = require("./format_summary").formatSummary;
const compactThreshold = require("./compact_threshold").compactThreshold;
const exportSchedule = require("./export_schedule").exportSchedule;
const annotateBatch = require("./annotate_batch").annotateBatch;
const summarizeBatch = require("./summarize_batch").summarizeBatch;
const mergeLedger = require("./merge_ledger").mergeLedger;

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/tagTaxonomy", handler: route(tagTaxonomy) },
  { path: "/enrichLedger", handler: route(enrichLedger) },
  { path: "/formatSummary", handler: route(formatSummary) },
  { path: "/compactThreshold", handler: route(compactThreshold) },
  { path: "/exportSchedule", handler: route(exportSchedule) },
  { path: "/annotateBatch", handler: route(annotateBatch) },
  { path: "/summarizeBatch", handler: route(summarizeBatch) },
  { path: "/mergeLedger", handler: route(mergeLedger) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
