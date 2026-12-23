const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const triggerRollback = require("./rollback_trigger").triggerRollback;
const buildRoster = require("./build_roster").buildRoster;
const rotateBundle = require("./rotate_bundle").rotateBundle;
const archiveArtifact = require("./archive_artifact").archiveArtifact;
const exportRoster = require("./export_roster").exportRoster;
const validateReceipt = require("./validate_receipt").validateReceipt;
const resolveDigest = require("./resolve_digest").resolveDigest;
const formatThreshold = require("./format_threshold").formatThreshold;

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
app.use("/triggerRollback", express.Router({ mergeParams: true }).post("/", route(triggerRollback)));
app.use("/buildRoster", express.Router({ mergeParams: true }).post("/", route(buildRoster)));
app.use("/rotateBundle", express.Router({ mergeParams: true }).post("/", route(rotateBundle)));
app.use("/archiveArtifact", express.Router({ mergeParams: true }).post("/", route(archiveArtifact)));
app.use("/exportRoster", express.Router({ mergeParams: true }).post("/", route(exportRoster)));
app.use("/validateReceipt", express.Router({ mergeParams: true }).post("/", route(validateReceipt)));
app.use("/resolveDigest", express.Router({ mergeParams: true }).post("/", route(resolveDigest)));
app.use("/formatThreshold", express.Router({ mergeParams: true }).post("/", route(formatThreshold)));

app.listen(3000, "0.0.0.0");
