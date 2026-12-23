const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const creditWallet = require("./wallet_credit").creditWallet;
const mergeDispute = require("./merge_dispute").mergeDispute;
const fetchPayout = require("./fetch_payout").fetchPayout;
const publishCheckpoint = require("./publish_checkpoint").publishCheckpoint;
const normalizeManifest = require("./normalize_manifest").normalizeManifest;
const mergePayout = require("./merge_payout").mergePayout;
const renderDigest = require("./render_digest").renderDigest;
const reconcileThreshold = require("./reconcile_threshold").reconcileThreshold;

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
const ROUTES = [
  { path: "/creditWallet", handler: route(creditWallet) },
  { path: "/mergeDispute", handler: route(mergeDispute) },
  { path: "/fetchPayout", handler: route(fetchPayout) },
  { path: "/publishCheckpoint", handler: route(publishCheckpoint) },
  { path: "/normalizeManifest", handler: route(normalizeManifest) },
  { path: "/mergePayout", handler: route(mergePayout) },
  { path: "/renderDigest", handler: route(renderDigest) },
  { path: "/reconcileThreshold", handler: route(reconcileThreshold) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
