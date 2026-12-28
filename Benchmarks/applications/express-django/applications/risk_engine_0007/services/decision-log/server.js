const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const recordDecision = require("./decision_record").recordDecision;
const annotateCase = require("./annotate_case").annotateCase;
const verifyBatch = require("./verify_batch").verifyBatch;
const renderSchedule = require("./render_schedule").renderSchedule;
const normalizeDecision = require("./normalize_decision").normalizeDecision;
const enrichThreshold = require("./enrich_threshold").enrichThreshold;
const publishBatch = require("./publish_batch").publishBatch;
const pruneRecord = require("./prune_record").pruneRecord;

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

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/recordDecision", express.Router({ mergeParams: true }).post("/", route(recordDecision)));
app.use("/annotateCase", express.Router({ mergeParams: true }).post("/", route(annotateCase)));
app.use("/verifyBatch", express.Router({ mergeParams: true }).post("/", route(verifyBatch)));
app.use("/renderSchedule", express.Router({ mergeParams: true }).post("/", route(renderSchedule)));
app.use("/normalizeDecision", express.Router({ mergeParams: true }).post("/", route(normalizeDecision)));
app.use("/enrichThreshold", express.Router({ mergeParams: true }).post("/", route(enrichThreshold)));
app.use("/publishBatch", express.Router({ mergeParams: true }).post("/", route(publishBatch)));
app.use("/pruneRecord", express.Router({ mergeParams: true }).post("/", route(pruneRecord)));

app.listen(3000, "0.0.0.0");
