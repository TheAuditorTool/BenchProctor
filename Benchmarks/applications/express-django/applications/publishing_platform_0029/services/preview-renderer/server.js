const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const renderPreview = require("./preview_render").renderPreview;
const formatRecord = require("./format_record").formatRecord;
const reconcileSchedule = require("./reconcile_schedule").reconcileSchedule;
const rotateThreshold = require("./rotate_threshold").rotateThreshold;
const resolveArticle = require("./resolve_article").resolveArticle;
const annotateSummary = require("./annotate_summary").annotateSummary;
const exportSummary = require("./export_summary").exportSummary;
const buildWindow = require("./build_window").buildWindow;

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
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/renderPreview", express.Router({ mergeParams: true }).post("/", renderPreview));
app.use("/formatRecord", express.Router({ mergeParams: true }).post("/", formatRecord));
app.use("/reconcileSchedule", express.Router({ mergeParams: true }).post("/", reconcileSchedule));
app.use("/rotateThreshold", express.Router({ mergeParams: true }).post("/", rotateThreshold));
app.use("/resolveArticle", express.Router({ mergeParams: true }).post("/", resolveArticle));
app.use("/annotateSummary", express.Router({ mergeParams: true }).post("/", annotateSummary));
app.use("/exportSummary", express.Router({ mergeParams: true }).post("/", exportSummary));
app.use("/buildWindow", express.Router({ mergeParams: true }).post("/", buildWindow));

app.listen(3000, "0.0.0.0");
