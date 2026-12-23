const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const cutRelease = require("./release_cut").cutRelease;
const enrichRelease = require("./enrich_release").enrichRelease;
const verifyRoster = require("./verify_roster").verifyRoster;
const renderArtifact = require("./render_artifact").renderArtifact;
const buildManifest = require("./build_manifest").buildManifest;
const renderReceipt = require("./render_receipt").renderReceipt;
const formatHeader = require("./format_header").formatHeader;
const normalizePolicy = require("./normalize_policy").normalizePolicy;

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

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/cutRelease", handler: cutRelease },
  { path: "/enrichRelease/:id", handler: enrichRelease },
  { path: "/verifyRoster", handler: verifyRoster },
  { path: "/renderArtifact", handler: renderArtifact },
  { path: "/buildManifest", handler: buildManifest },
  { path: "/renderReceipt", handler: renderReceipt },
  { path: "/formatHeader", handler: formatHeader },
  { path: "/normalizePolicy", handler: normalizePolicy },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
