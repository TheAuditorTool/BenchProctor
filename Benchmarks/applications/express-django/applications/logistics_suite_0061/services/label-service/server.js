const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");

const createLabel = require("./label_create").createLabel;
const renderHeader = require("./render_header").renderHeader;
const verifyRecord = require("./verify_record").verifyRecord;
const mergeRecord = require("./merge_record").mergeRecord;
const exportWindow = require("./export_window").exportWindow;
const buildSchedule = require("./build_schedule").buildSchedule;
const rotateConfig = require("./rotate_config").rotateConfig;
const archiveLedger = require("./archive_ledger").archiveLedger;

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
app.use("/createLabel", express.Router({ mergeParams: true }).post("/", route(createLabel)));
app.use("/renderHeader", express.Router({ mergeParams: true }).post("/", route(renderHeader)));
app.use("/verifyRecord", express.Router({ mergeParams: true }).post("/", route(verifyRecord)));
app.use("/mergeRecord", express.Router({ mergeParams: true }).post("/", route(mergeRecord)));
app.use("/exportWindow", express.Router({ mergeParams: true }).post("/", route(exportWindow)));
app.use("/buildSchedule", express.Router({ mergeParams: true }).post("/", route(buildSchedule)));
app.use("/rotateConfig", express.Router({ mergeParams: true }).post("/", route(rotateConfig)));
app.use("/archiveLedger", express.Router({ mergeParams: true }).post("/", route(archiveLedger)));

app.listen(3000, "0.0.0.0");
