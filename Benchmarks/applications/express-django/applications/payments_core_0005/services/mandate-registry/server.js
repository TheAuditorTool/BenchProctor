const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const registerMandate = require("./mandate_register").registerMandate;
const rotateBundle = require("./rotate_bundle").rotateBundle;
const fetchSchedule = require("./fetch_schedule").fetchSchedule;
const collectPolicy = require("./collect_policy").collectPolicy;
const normalizeRecord = require("./normalize_record").normalizeRecord;
const formatReport = require("./format_report").formatReport;
const exportLedger = require("./export_ledger").exportLedger;
const loadManifest = require("./load_manifest").loadManifest;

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

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/registerMandate", express.Router({ mergeParams: true }).post("/", route(registerMandate)));
app.use("/rotateBundle/:id", express.Router({ mergeParams: true }).post("/", route(rotateBundle)));
app.use("/fetchSchedule", express.Router({ mergeParams: true }).post("/", route(fetchSchedule)));
app.use("/collectPolicy/:id", express.Router({ mergeParams: true }).post("/", route(collectPolicy)));
app.use("/normalizeRecord", express.Router({ mergeParams: true }).post("/", route(normalizeRecord)));
app.use("/formatReport", express.Router({ mergeParams: true }).post("/", route(formatReport)));
app.use("/exportLedger", express.Router({ mergeParams: true }).post("/", route(exportLedger)));
app.use("/loadManifest", express.Router({ mergeParams: true }).post("/", route(loadManifest)));

app.listen(3000, "0.0.0.0");
