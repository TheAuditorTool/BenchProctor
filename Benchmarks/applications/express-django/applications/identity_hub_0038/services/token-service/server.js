const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const cookieParser = require("cookie-parser");

const mintToken = require("./token_mint").mintToken;
const reconcileConfig = require("./reconcile_config").reconcileConfig;
const formatSession = require("./format_session").formatSession;
const auditThreshold = require("./audit_threshold").auditThreshold;
const buildReport = require("./build_report").buildReport;
const renderConfig = require("./render_config").renderConfig;
const validateSchedule = require("./validate_schedule").validateSchedule;
const renderSchedule = require("./render_schedule").renderSchedule;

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/mintToken", mintToken);
app.post("/reconcileConfig", reconcileConfig);
app.post("/formatSession", formatSession);
app.post("/auditThreshold", auditThreshold);
app.post("/buildReport", buildReport);
app.post("/renderConfig", renderConfig);
app.post("/validateSchedule", validateSchedule);
app.post("/renderSchedule", renderSchedule);

app.listen(3000, "0.0.0.0");
