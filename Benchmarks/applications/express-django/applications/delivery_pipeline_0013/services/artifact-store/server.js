const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const cookieParser = require("cookie-parser");

const publishArtifact = require("./artifact_publish").publishArtifact;
const mergeRoster = require("./merge_roster").mergeRoster;
const fetchThreshold = require("./fetch_threshold").fetchThreshold;
const verifyRecord = require("./verify_record").verifyRecord;
const pruneReceipt = require("./prune_receipt").pruneReceipt;
const buildReport = require("./build_report").buildReport;
const reconcileRelease = require("./reconcile_release").reconcileRelease;
const validateSummary = require("./validate_summary").validateSummary;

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

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/publishArtifact").post(publishArtifact);
app.route("/mergeRoster/:id").post(mergeRoster);
app.route("/fetchThreshold").post(fetchThreshold);
app.route("/verifyRecord").post(verifyRecord);
app.route("/pruneReceipt/:id").post(pruneReceipt);
app.route("/buildReport").post(buildReport);
app.route("/reconcileRelease").post(reconcileRelease);
app.route("/validateSummary").post(validateSummary);

app.listen(3000, "0.0.0.0");
