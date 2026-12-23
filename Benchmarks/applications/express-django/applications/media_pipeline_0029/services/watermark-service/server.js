const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const applyWatermark = require("./watermark_apply").applyWatermark;
const exportProfile = require("./export_profile").exportProfile;
const formatProfile = require("./format_profile").formatProfile;
const loadReport = require("./load_report").loadReport;
const reconcileThreshold = require("./reconcile_threshold").reconcileThreshold;
const resolveConfig = require("./resolve_config").resolveConfig;
const pruneConfig = require("./prune_config").pruneConfig;
const fetchConfig = require("./fetch_config").fetchConfig;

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
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/applyWatermark").post(applyWatermark);
app.route("/exportProfile").post(exportProfile);
app.route("/formatProfile").post(formatProfile);
app.route("/loadReport").post(loadReport);
app.route("/reconcileThreshold").post(reconcileThreshold);
app.route("/resolveConfig").post(resolveConfig);
app.route("/pruneConfig").post(pruneConfig);
app.route("/fetchConfig/:id").post(fetchConfig);

app.listen(3000, "0.0.0.0");
