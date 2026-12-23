const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const composeTemplate = require("./template_compose").composeTemplate;
const validateManifest = require("./validate_manifest").validateManifest;
const collectReceipt = require("./collect_receipt").collectReceipt;
const archiveCheckpoint = require("./archive_checkpoint").archiveCheckpoint;
const verifySnapshot = require("./verify_snapshot").verifySnapshot;
const publishReport = require("./publish_report").publishReport;
const collectCheckpoint = require("./collect_checkpoint").collectCheckpoint;
const collectHeader = require("./collect_header").collectHeader;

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
app.route("/composeTemplate").post(composeTemplate);
app.route("/validateManifest").post(validateManifest);
app.route("/collectReceipt").post(collectReceipt);
app.route("/archiveCheckpoint").post(archiveCheckpoint);
app.route("/verifySnapshot").post(verifySnapshot);
app.route("/publishReport").post(publishReport);
app.route("/collectCheckpoint").post(collectCheckpoint);
app.route("/collectHeader").post(collectHeader);

app.listen(3000, "0.0.0.0");
