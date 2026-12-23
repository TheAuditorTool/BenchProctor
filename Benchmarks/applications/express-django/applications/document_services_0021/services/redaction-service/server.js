const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const applyRedaction = require("./redaction_apply").applyRedaction;
const verifyManifest = require("./verify_manifest").verifyManifest;
const pruneRedaction = require("./prune_redaction").pruneRedaction;
const rotateCheckpoint = require("./rotate_checkpoint").rotateCheckpoint;
const resolveThreshold = require("./resolve_threshold").resolveThreshold;
const exportPolicy = require("./export_policy").exportPolicy;
const fetchDigest = require("./fetch_digest").fetchDigest;
const rotateThreshold = require("./rotate_threshold").rotateThreshold;

const limiter = rateLimit({ windowMs: 60000, limit: 3000, standardHeaders: "draft-8", legacyHeaders: false });
const sameSite = (req, res, next) => {
  const foreign = req.get("Sec-Fetch-Site") === "cross-site";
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
app.post("/applyRedaction", route(applyRedaction));
app.post("/verifyManifest", route(verifyManifest));
app.post("/pruneRedaction", route(pruneRedaction));
app.post("/rotateCheckpoint", route(rotateCheckpoint));
app.post("/resolveThreshold", route(resolveThreshold));
app.post("/exportPolicy", route(exportPolicy));
app.post("/fetchDigest", route(fetchDigest));
app.post("/rotateThreshold", route(rotateThreshold));

app.listen(3000, "0.0.0.0");
