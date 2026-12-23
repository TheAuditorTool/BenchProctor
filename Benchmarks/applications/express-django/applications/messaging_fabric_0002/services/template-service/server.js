const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const composeTemplate = require("./template_compose").composeTemplate;
const compactCheckpoint = require("./compact_checkpoint").compactCheckpoint;
const normalizePolicy = require("./normalize_policy").normalizePolicy;
const resolveConfig = require("./resolve_config").resolveConfig;
const pruneDigest = require("./prune_digest").pruneDigest;
const reconcileManifest = require("./reconcile_manifest").reconcileManifest;
const publishSubscription = require("./publish_subscription").publishSubscription;
const loadConfig = require("./load_config").loadConfig;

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

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/composeTemplate", handler: composeTemplate },
  { path: "/compactCheckpoint", handler: compactCheckpoint },
  { path: "/normalizePolicy/:id", handler: normalizePolicy },
  { path: "/resolveConfig", handler: resolveConfig },
  { path: "/pruneDigest", handler: pruneDigest },
  { path: "/reconcileManifest", handler: reconcileManifest },
  { path: "/publishSubscription", handler: publishSubscription },
  { path: "/loadConfig", handler: loadConfig },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
