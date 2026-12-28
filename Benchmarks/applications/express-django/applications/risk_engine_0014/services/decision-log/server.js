const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const recordDecision = require("./decision_record").recordDecision;
const buildWindow = require("./build_window").buildWindow;
const compactWindow = require("./compact_window").compactWindow;
const publishLedger = require("./publish_ledger").publishLedger;
const renderThreshold = require("./render_threshold").renderThreshold;
const reconcileCheckpoint = require("./reconcile_checkpoint").reconcileCheckpoint;
const formatCheckpoint = require("./format_checkpoint").formatCheckpoint;
const validateBatch = require("./validate_batch").validateBatch;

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
app.use("/recordDecision", express.Router({ mergeParams: true }).post("/", route(recordDecision)));
app.use("/buildWindow", express.Router({ mergeParams: true }).post("/", route(buildWindow)));
app.use("/compactWindow", express.Router({ mergeParams: true }).post("/", route(compactWindow)));
app.use("/publishLedger", express.Router({ mergeParams: true }).post("/", route(publishLedger)));
app.use("/renderThreshold", express.Router({ mergeParams: true }).post("/", route(renderThreshold)));
app.use("/reconcileCheckpoint", express.Router({ mergeParams: true }).post("/", route(reconcileCheckpoint)));
app.use("/formatCheckpoint", express.Router({ mergeParams: true }).post("/", route(formatCheckpoint)));
app.use("/validateBatch", express.Router({ mergeParams: true }).post("/", route(validateBatch)));

app.listen(3000, "0.0.0.0");
