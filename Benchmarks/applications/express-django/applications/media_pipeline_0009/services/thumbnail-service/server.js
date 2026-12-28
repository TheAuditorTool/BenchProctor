const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const renderThumbnail = require("./thumbnail_render").renderThumbnail;
const enrichStream = require("./enrich_stream").enrichStream;
const loadWindow = require("./load_window").loadWindow;
const enrichCaption = require("./enrich_caption").enrichCaption;
const rotateLedger = require("./rotate_ledger").rotateLedger;
const auditReport = require("./audit_report").auditReport;
const formatBatch = require("./format_batch").formatBatch;
const annotateConfig = require("./annotate_config").annotateConfig;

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
app.use("/renderThumbnail", express.Router({ mergeParams: true }).post("/", route(renderThumbnail)));
app.use("/enrichStream", express.Router({ mergeParams: true }).post("/", route(enrichStream)));
app.use("/loadWindow", express.Router({ mergeParams: true }).post("/", route(loadWindow)));
app.use("/enrichCaption", express.Router({ mergeParams: true }).post("/", route(enrichCaption)));
app.use("/rotateLedger", express.Router({ mergeParams: true }).post("/", route(rotateLedger)));
app.use("/auditReport", express.Router({ mergeParams: true }).post("/", route(auditReport)));
app.use("/formatBatch", express.Router({ mergeParams: true }).post("/", route(formatBatch)));
app.use("/annotateConfig", express.Router({ mergeParams: true }).post("/", route(annotateConfig)));

app.listen(3000, "0.0.0.0");
