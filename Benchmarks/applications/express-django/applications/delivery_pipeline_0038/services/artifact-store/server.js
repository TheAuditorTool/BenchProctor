const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");

const publishArtifact = require("./artifact_publish").publishArtifact;
const normalizeReceipt = require("./normalize_receipt").normalizeReceipt;
const summarizeRoster = require("./summarize_roster").summarizeRoster;
const rotateArtifact = require("./rotate_artifact").rotateArtifact;
const loadLedger = require("./load_ledger").loadLedger;
const formatApproval = require("./format_approval").formatApproval;
const collectHeader = require("./collect_header").collectHeader;
const validateSchedule = require("./validate_schedule").validateSchedule;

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
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/publishArtifact", express.Router({ mergeParams: true }).post("/", route(publishArtifact)));
app.use("/normalizeReceipt", express.Router({ mergeParams: true }).post("/", route(normalizeReceipt)));
app.use("/summarizeRoster", express.Router({ mergeParams: true }).post("/", route(summarizeRoster)));
app.use("/rotateArtifact", express.Router({ mergeParams: true }).post("/", route(rotateArtifact)));
app.use("/loadLedger", express.Router({ mergeParams: true }).post("/", route(loadLedger)));
app.use("/formatApproval", express.Router({ mergeParams: true }).post("/", route(formatApproval)));
app.use("/collectHeader", express.Router({ mergeParams: true }).post("/", route(collectHeader)));
app.use("/validateSchedule", express.Router({ mergeParams: true }).post("/", route(validateSchedule)));

app.listen(3000, "0.0.0.0");
