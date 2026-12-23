const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");

const triageAlert = require("./alert_triage").triageAlert;
const buildProfile = require("./build_profile").buildProfile;
const publishRoster = require("./publish_roster").publishRoster;
const renderThreshold = require("./render_threshold").renderThreshold;
const pruneSchedule = require("./prune_schedule").pruneSchedule;
const pruneDecision = require("./prune_decision").pruneDecision;
const auditSnapshot = require("./audit_snapshot").auditSnapshot;
const fetchSchedule = require("./fetch_schedule").fetchSchedule;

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/triageAlert", triageAlert);
app.post("/buildProfile", buildProfile);
app.post("/publishRoster", publishRoster);
app.post("/renderThreshold", renderThreshold);
app.post("/pruneSchedule", pruneSchedule);
app.post("/pruneDecision", pruneDecision);
app.post("/auditSnapshot", auditSnapshot);
app.post("/fetchSchedule", fetchSchedule);

app.listen(3000, "0.0.0.0");
