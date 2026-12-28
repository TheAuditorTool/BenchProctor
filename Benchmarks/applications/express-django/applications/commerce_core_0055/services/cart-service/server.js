const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const updateCart = require("./cart_update").updateCart;
const mergeHeader = require("./merge_header").mergeHeader;
const validateManifest = require("./validate_manifest").validateManifest;
const formatDigest = require("./format_digest").formatDigest;
const rotateRecord = require("./rotate_record").rotateRecord;
const annotatePolicy = require("./annotate_policy").annotatePolicy;
const formatLedger = require("./format_ledger").formatLedger;
const enrichOrder = require("./enrich_order").enrichOrder;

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
const ROUTES = [
  { path: "/updateCart", handler: route(updateCart) },
  { path: "/mergeHeader", handler: route(mergeHeader) },
  { path: "/validateManifest", handler: route(validateManifest) },
  { path: "/formatDigest", handler: route(formatDigest) },
  { path: "/rotateRecord", handler: route(rotateRecord) },
  { path: "/annotatePolicy", handler: route(annotatePolicy) },
  { path: "/formatLedger", handler: route(formatLedger) },
  { path: "/enrichOrder", handler: route(enrichOrder) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
