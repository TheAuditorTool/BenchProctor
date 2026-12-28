const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");

const runScreening = require("./screening_run").runScreening;
const resolveDigest = require("./resolve_digest").resolveDigest;
const compactDecision = require("./compact_decision").compactDecision;
const summarizeBatch = require("./summarize_batch").summarizeBatch;
const formatThreshold = require("./format_threshold").formatThreshold;
const rotateRule = require("./rotate_rule").rotateRule;
const resolveRoster = require("./resolve_roster").resolveRoster;
const pruneManifest = require("./prune_manifest").pruneManifest;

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
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/runScreening", runScreening);
app.post("/resolveDigest", resolveDigest);
app.post("/compactDecision", compactDecision);
app.post("/summarizeBatch", summarizeBatch);
app.post("/formatThreshold", formatThreshold);
app.post("/rotateRule", rotateRule);
app.post("/resolveRoster/:id", resolveRoster);
app.post("/pruneManifest", pruneManifest);

app.listen(3000, "0.0.0.0");
