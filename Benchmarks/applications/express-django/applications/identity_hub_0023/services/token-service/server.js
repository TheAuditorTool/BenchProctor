const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const mintToken = require("./token_mint").mintToken;
const annotatePolicy = require("./annotate_policy").annotatePolicy;
const resolveSummary = require("./resolve_summary").resolveSummary;
const enrichCheckpoint = require("./enrich_checkpoint").enrichCheckpoint;
const auditDigest = require("./audit_digest").auditDigest;
const loadDigest = require("./load_digest").loadDigest;
const buildSummary = require("./build_summary").buildSummary;
const exportCheckpoint = require("./export_checkpoint").exportCheckpoint;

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
app.route("/mintToken").post(mintToken);
app.route("/annotatePolicy").post(annotatePolicy);
app.route("/resolveSummary").post(resolveSummary);
app.route("/enrichCheckpoint").post(enrichCheckpoint);
app.route("/auditDigest").post(auditDigest);
app.route("/loadDigest").post(loadDigest);
app.route("/buildSummary").post(buildSummary);
app.route("/exportCheckpoint").post(exportCheckpoint);

app.listen(3000, "0.0.0.0");
