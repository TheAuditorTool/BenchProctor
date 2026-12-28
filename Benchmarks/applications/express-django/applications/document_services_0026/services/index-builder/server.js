const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const indexDocument = require("./search_index").indexDocument;
const rotateSummary = require("./rotate_summary").rotateSummary;
const enrichCheckpoint = require("./enrich_checkpoint").enrichCheckpoint;
const summarizeConversion = require("./summarize_conversion").summarizeConversion;
const pruneProfile = require("./prune_profile").pruneProfile;
const annotateManifest = require("./annotate_manifest").annotateManifest;
const collectConfig = require("./collect_config").collectConfig;
const archiveRoster = require("./archive_roster").archiveRoster;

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

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/indexDocument").post(indexDocument);
app.route("/rotateSummary/:id").post(rotateSummary);
app.route("/enrichCheckpoint").post(enrichCheckpoint);
app.route("/summarizeConversion").post(summarizeConversion);
app.route("/pruneProfile").post(pruneProfile);
app.route("/annotateManifest/:id").post(annotateManifest);
app.route("/collectConfig").post(collectConfig);
app.route("/archiveRoster").post(archiveRoster);

app.listen(3000, "0.0.0.0");
