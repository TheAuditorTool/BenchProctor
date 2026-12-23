const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const requestApproval = require("./approval_request").requestApproval;
const mergeSchedule = require("./merge_schedule").mergeSchedule;
const fetchReceipt = require("./fetch_receipt").fetchReceipt;
const fetchReport = require("./fetch_report").fetchReport;
const enrichHeader = require("./enrich_header").enrichHeader;
const normalizeHeader = require("./normalize_header").normalizeHeader;
const compactCanary = require("./compact_canary").compactCanary;
const archiveManifest = require("./archive_manifest").archiveManifest;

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
app.use("/requestApproval", express.Router({ mergeParams: true }).post("/", requestApproval));
app.use("/mergeSchedule", express.Router({ mergeParams: true }).post("/", mergeSchedule));
app.use("/fetchReceipt", express.Router({ mergeParams: true }).post("/", fetchReceipt));
app.use("/fetchReport", express.Router({ mergeParams: true }).post("/", fetchReport));
app.use("/enrichHeader", express.Router({ mergeParams: true }).post("/", enrichHeader));
app.use("/normalizeHeader", express.Router({ mergeParams: true }).post("/", normalizeHeader));
app.use("/compactCanary", express.Router({ mergeParams: true }).post("/", compactCanary));
app.use("/archiveManifest", express.Router({ mergeParams: true }).post("/", archiveManifest));

app.listen(3000, "0.0.0.0");
