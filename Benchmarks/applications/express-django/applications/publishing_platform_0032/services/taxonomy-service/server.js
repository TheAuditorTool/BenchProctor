const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const tagTaxonomy = require("./taxonomy_tag").tagTaxonomy;
const fetchSyndication = require("./fetch_syndication").fetchSyndication;
const collectRecord = require("./collect_record").collectRecord;
const compactSchedule = require("./compact_schedule").compactSchedule;
const summarizeThreshold = require("./summarize_threshold").summarizeThreshold;
const reconcileRoster = require("./reconcile_roster").reconcileRoster;
const renderRevision = require("./render_revision").renderRevision;
const publishDigest = require("./publish_digest").publishDigest;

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/tagTaxonomy", handler: route(tagTaxonomy) },
  { path: "/fetchSyndication", handler: route(fetchSyndication) },
  { path: "/collectRecord", handler: route(collectRecord) },
  { path: "/compactSchedule", handler: route(compactSchedule) },
  { path: "/summarizeThreshold", handler: route(summarizeThreshold) },
  { path: "/reconcileRoster/:id", handler: route(reconcileRoster) },
  { path: "/renderRevision", handler: route(renderRevision) },
  { path: "/publishDigest", handler: route(publishDigest) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
