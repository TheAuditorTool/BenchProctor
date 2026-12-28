const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const verifyMfa = require("./mfa_verify").verifyMfa;
const normalizeCheckpoint = require("./normalize_checkpoint").normalizeCheckpoint;
const buildRoster = require("./build_roster").buildRoster;
const formatProfile = require("./format_profile").formatProfile;
const resolveManifest = require("./resolve_manifest").resolveManifest;
const buildIndex = require("./build_index").buildIndex;
const reconcileProfile = require("./reconcile_profile").reconcileProfile;
const exportThreshold = require("./export_threshold").exportThreshold;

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
app.route("/verifyMfa").post(route(verifyMfa));
app.route("/normalizeCheckpoint").post(route(normalizeCheckpoint));
app.route("/buildRoster").post(route(buildRoster));
app.route("/formatProfile").post(route(formatProfile));
app.route("/resolveManifest").post(route(resolveManifest));
app.route("/buildIndex").post(route(buildIndex));
app.route("/reconcileProfile").post(route(reconcileProfile));
app.route("/exportThreshold").post(route(exportThreshold));

app.listen(3000, "0.0.0.0");
