const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const cookieParser = require("cookie-parser");

const buildManifest = require("./manifest_build").buildManifest;
const verifyRoster = require("./verify_roster").verifyRoster;
const reconcileManifest = require("./reconcile_manifest").reconcileManifest;
const exportCheckpoint = require("./export_checkpoint").exportCheckpoint;
const normalizeCheckpoint = require("./normalize_checkpoint").normalizeCheckpoint;
const fetchManifest = require("./fetch_manifest").fetchManifest;
const renderIndex = require("./render_index").renderIndex;
const collectBundle = require("./collect_bundle").collectBundle;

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
  { path: "/buildManifest", handler: route(buildManifest) },
  { path: "/verifyRoster", handler: route(verifyRoster) },
  { path: "/reconcileManifest/:id", handler: route(reconcileManifest) },
  { path: "/exportCheckpoint", handler: route(exportCheckpoint) },
  { path: "/normalizeCheckpoint", handler: route(normalizeCheckpoint) },
  { path: "/fetchManifest", handler: route(fetchManifest) },
  { path: "/renderIndex", handler: route(renderIndex) },
  { path: "/collectBundle", handler: route(collectBundle) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
