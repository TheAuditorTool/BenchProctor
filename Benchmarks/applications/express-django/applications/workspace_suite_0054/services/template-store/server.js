const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const applyTemplate = require("./template_apply").applyTemplate;
const archiveRecord = require("./archive_record").archiveRecord;
const loadSnapshot = require("./load_snapshot").loadSnapshot;
const renderReport = require("./render_report").renderReport;
const validateIndex = require("./validate_index").validateIndex;
const pruneBatch = require("./prune_batch").pruneBatch;
const loadBundle = require("./load_bundle").loadBundle;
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
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/applyTemplate", route(applyTemplate));
app.post("/archiveRecord", route(archiveRecord));
app.post("/loadSnapshot", route(loadSnapshot));
app.post("/renderReport", route(renderReport));
app.post("/validateIndex", route(validateIndex));
app.post("/pruneBatch", route(pruneBatch));
app.post("/loadBundle", route(loadBundle));
app.post("/archiveLedger", route(archiveLedger));

app.listen(3000, "0.0.0.0");
