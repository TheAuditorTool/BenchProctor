const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const cookieParser = require("cookie-parser");

const pullSupplierFeed = require("./supplier_feed").pullSupplierFeed;
const rotatePolicy = require("./rotate_policy").rotatePolicy;
const formatSupplier = require("./format_supplier").formatSupplier;
const collectSupplier = require("./collect_supplier").collectSupplier;
const exportRecord = require("./export_record").exportRecord;
const enrichBundle = require("./enrich_bundle").enrichBundle;
const collectThreshold = require("./collect_threshold").collectThreshold;
const normalizeRecord = require("./normalize_record").normalizeRecord;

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/pullSupplierFeed", handler: route(pullSupplierFeed) },
  { path: "/rotatePolicy", handler: route(rotatePolicy) },
  { path: "/formatSupplier", handler: route(formatSupplier) },
  { path: "/collectSupplier", handler: route(collectSupplier) },
  { path: "/exportRecord", handler: route(exportRecord) },
  { path: "/enrichBundle", handler: route(enrichBundle) },
  { path: "/collectThreshold", handler: route(collectThreshold) },
  { path: "/normalizeRecord", handler: route(normalizeRecord) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
