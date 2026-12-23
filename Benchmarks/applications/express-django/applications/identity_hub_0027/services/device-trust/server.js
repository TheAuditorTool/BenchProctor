const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const enrollDevice = require("./device_enroll").enrollDevice;
const summarizeBundle = require("./summarize_bundle").summarizeBundle;
const collectLedger = require("./collect_ledger").collectLedger;
const compactSession = require("./compact_session").compactSession;
const resolveSession = require("./resolve_session").resolveSession;
const pruneToken = require("./prune_token").pruneToken;
const archiveReport = require("./archive_report").archiveReport;
const exportSession = require("./export_session").exportSession;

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
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/enrollDevice", express.Router({ mergeParams: true }).post("/", enrollDevice));
app.use("/summarizeBundle", express.Router({ mergeParams: true }).post("/", summarizeBundle));
app.use("/collectLedger", express.Router({ mergeParams: true }).post("/", collectLedger));
app.use("/compactSession", express.Router({ mergeParams: true }).post("/", compactSession));
app.use("/resolveSession", express.Router({ mergeParams: true }).post("/", resolveSession));
app.use("/pruneToken", express.Router({ mergeParams: true }).post("/", pruneToken));
app.use("/archiveReport/:id", express.Router({ mergeParams: true }).post("/", archiveReport));
app.use("/exportSession", express.Router({ mergeParams: true }).post("/", exportSession));

app.listen(3000, "0.0.0.0");
