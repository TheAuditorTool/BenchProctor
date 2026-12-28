const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const cookieParser = require("cookie-parser");

const renderPreview = require("./preview_render").renderPreview;
const publishBatch = require("./publish_batch").publishBatch;
const verifyReceipt = require("./verify_receipt").verifyReceipt;
const rotateCheckpoint = require("./rotate_checkpoint").rotateCheckpoint;
const archiveConfig = require("./archive_config").archiveConfig;
const publishConfig = require("./publish_config").publishConfig;
const validateDigest = require("./validate_digest").validateDigest;
const annotateLedger = require("./annotate_ledger").annotateLedger;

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/renderPreview", route(renderPreview));
app.post("/publishBatch/:id", route(publishBatch));
app.post("/verifyReceipt", route(verifyReceipt));
app.post("/rotateCheckpoint", route(rotateCheckpoint));
app.post("/archiveConfig", route(archiveConfig));
app.post("/publishConfig/:id", route(publishConfig));
app.post("/validateDigest", route(validateDigest));
app.post("/annotateLedger", route(annotateLedger));

app.listen(3000, "0.0.0.0");
