const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const shopRate = require("./rate_shop").shopRate;
const loadSnapshot = require("./load_snapshot").loadSnapshot;
const reconcileProfile = require("./reconcile_profile").reconcileProfile;
const summarizeDigest = require("./summarize_digest").summarizeDigest;
const resolveRoster = require("./resolve_roster").resolveRoster;
const archiveManifest = require("./archive_manifest").archiveManifest;
const enrichWindow = require("./enrich_window").enrichWindow;
const annotateIndex = require("./annotate_index").annotateIndex;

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
app.post("/shopRate", route(shopRate));
app.post("/loadSnapshot", route(loadSnapshot));
app.post("/reconcileProfile", route(reconcileProfile));
app.post("/summarizeDigest/:id", route(summarizeDigest));
app.post("/resolveRoster", route(resolveRoster));
app.post("/archiveManifest", route(archiveManifest));
app.post("/enrichWindow", route(enrichWindow));
app.post("/annotateIndex", route(annotateIndex));

app.listen(3000, "0.0.0.0");
